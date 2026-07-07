import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
} from "react-native";

const initialEvents = [
  {
    id: "1",
    title: "Warsztaty JavaScript",
    date: "12.07.2026",
    category: "Nauka",
    location: "Katowice",
    favorite: false,
    badge: "Nowe",
  },
  {
    id: "2",
    title: "Turniej piłki nożnej",
    date: "15.07.2026",
    category: "Sport",
    location: "Sosnowiec",
    favorite: true,
    badge: "Popularne",
  },
  {
    id: "3",
    title: "Koncert muzyki filmowej",
    date: "18.07.2026",
    category: "Muzyka",
    location: "Gliwice",
    favorite: false,
    badge: "Popularne",
  },
  {
    id: "4",
    title: "Wieczór filmowy",
    date: "20.07.2026",
    category: "Film",
    location: "Katowice",
    favorite: false,
    badge: "Nowe",
  },
  {
    id: "5",
    title: "Bieg miejski",
    date: "22.07.2026",
    category: "Sport",
    location: "Chorzów",
    favorite: false,
    badge: "Nowe",
  },
  {
    id: "6",
    title: "Pokaz kina letniego",
    date: "25.07.2026",
    category: "Film",
    location: "Mierzęcice",
    favorite: false,
    badge: "Popularne",
  },
];

const categories = ["Wszystkie", "Nauka", "Sport", "Muzyka", "Film"];

function EventCard({
  title,
  date,
  category,
  location,
  favorite,
  badge,
  onToggleFavorite,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.badge}>{badge}</Text>
      </View>

      <Text style={styles.cardText}>Data: {date}</Text>
      <Text style={styles.cardText}>Kategoria: {category}</Text>
      <Text style={styles.cardText}>Lokalizacja: {location}</Text>

      <Pressable
        style={favorite ? styles.favoriteButtonActive : styles.favoriteButton}
        onPress={onToggleFavorite}
      >
        <Text
          style={
            favorite
              ? styles.favoriteButtonTextActive
              : styles.favoriteButtonText
          }
        >
          {favorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
        </Text>
      </Pressable>
    </View>
  );
}

export default function App() {
  const [events, setEvents] = useState(initialEvents);
  const [searchText, setSearchText] = useState("");
  const [activeCategory, setActiveCategory] = useState("Wszystkie");
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const visibleEvents = events.filter((event) => {
    const matchesSearch = event.title
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesCategory =
      activeCategory === "Wszystkie" || event.category === activeCategory;

    const matchesFavorite = onlyFavorites ? event.favorite : true;

    return matchesSearch && matchesCategory && matchesFavorite;
  });

  function toggleFavorite(id) {
    const updatedEvents = events.map((event) => {
      if (event.id === id) {
        return {
          ...event,
          favorite: !event.favorite,
        };
      }

      return event;
    });

    setEvents(updatedEvents);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Katalog wydarzeń</Text>

        <Text style={styles.description}>
          Przeglądaj wydarzenia, filtruj je po kategorii i zapisuj wybrane
          pozycje jako ulubione.
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Szukaj wydarzenia..."
          value={searchText}
          onChangeText={setSearchText}
        />

        <View style={styles.filters}>
          {categories.map((category) => (
            <Pressable
              key={category}
              style={
                activeCategory === category
                  ? styles.categoryButtonActive
                  : styles.categoryButton
              }
              onPress={() => setActiveCategory(category)}
            >
              <Text
                style={
                  activeCategory === category
                    ? styles.categoryTextActive
                    : styles.categoryText
                }
              >
                {category}
              </Text>
            </Pressable>
          ))}
        </View>

        <Pressable
          style={
            onlyFavorites ? styles.onlyFavoritesActive : styles.onlyFavorites
          }
          onPress={() => setOnlyFavorites(!onlyFavorites)}
        >
          <Text
            style={
              onlyFavorites
                ? styles.onlyFavoritesTextActive
                : styles.onlyFavoritesText
            }
          >
            {onlyFavorites ? "Pokazuję tylko ulubione" : "Pokaż tylko ulubione"}
          </Text>
        </Pressable>

        <Text style={styles.resultsText}>
          Liczba widocznych wyników: {visibleEvents.length}
        </Text>

        <FlatList
          data={visibleEvents}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <EventCard
              title={item.title}
              date={item.date}
              category={item.category}
              location={item.location}
              favorite={item.favorite}
              badge={item.badge}
              onToggleFavorite={() => toggleFavorite(item.id)}
            />
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              Brak wydarzeń dla wybranych filtrów.
            </Text>
          }
          contentContainerStyle={styles.listContent}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#eef2f7",
  },
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 6,
  },
  description: {
    fontSize: 15,
    color: "#4b5563",
    marginBottom: 16,
  },
  input: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    marginBottom: 14,
  },
  filters: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 12,
  },
  categoryButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#d1d5db",
    marginRight: 8,
    marginBottom: 8,
  },
  categoryButtonActive: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: "#2563eb",
    borderWidth: 1,
    borderColor: "#2563eb",
    marginRight: 8,
    marginBottom: 8,
  },
  categoryText: {
    color: "#374151",
    fontWeight: "500",
  },
  categoryTextActive: {
    color: "#ffffff",
    fontWeight: "700",
  },
  onlyFavorites: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  onlyFavoritesActive: {
    backgroundColor: "#f59e0b",
    borderWidth: 1,
    borderColor: "#f59e0b",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  onlyFavoritesText: {
    color: "#374151",
    fontWeight: "600",
    textAlign: "center",
  },
  onlyFavoritesTextActive: {
    color: "#ffffff",
    fontWeight: "700",
    textAlign: "center",
  },
  resultsText: {
    fontSize: 15,
    color: "#374151",
    marginBottom: 10,
    fontWeight: "600",
  },
  listContent: {
    paddingBottom: 24,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
    flex: 1,
    marginRight: 8,
  },
  badge: {
    backgroundColor: "#dbeafe",
    color: "#1d4ed8",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    fontSize: 12,
    fontWeight: "700",
  },
  cardText: {
    fontSize: 14,
    color: "#4b5563",
    marginBottom: 4,
  },
  favoriteButton: {
    marginTop: 12,
    backgroundColor: "#f3f4f6",
    padding: 10,
    borderRadius: 10,
  },
  favoriteButtonActive: {
    marginTop: 12,
    backgroundColor: "#2563eb",
    padding: 10,
    borderRadius: 10,
  },
  favoriteButtonText: {
    color: "#374151",
    fontWeight: "600",
    textAlign: "center",
  },
  favoriteButtonTextActive: {
    color: "#ffffff",
    fontWeight: "700",
    textAlign: "center",
  },
  emptyText: {
    textAlign: "center",
    color: "#6b7280",
    marginTop: 30,
    fontSize: 16,
  },
});