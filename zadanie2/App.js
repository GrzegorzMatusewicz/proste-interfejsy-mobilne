import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from "react-native";

const BIO_LIMIT = 120;

function ProfileCard({ name, city, bio, isDark }) {
  return (
    <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{name.charAt(0).toUpperCase()}</Text>
      </View>

      <View style={styles.profileTextBox}>
        <Text style={[styles.profileName, isDark ? styles.textDark : styles.textLight]}>
          {name || "Brak imienia"}
        </Text>

        <Text style={isDark ? styles.mutedTextDark : styles.mutedTextLight}>
          {city || "Brak miasta"}
        </Text>

        <Text style={[styles.bioText, isDark ? styles.textDark : styles.textLight]}>
          {bio || "Brak opisu użytkownika."}
        </Text>
      </View>
    </View>
  );
}

function FormInput({
  label,
  value,
  onChangeText,
  placeholder,
  multiline,
  secureTextEntry,
  isDark,
}) {
  return (
    <View style={styles.inputGroup}>
      <Text style={[styles.label, isDark ? styles.textDark : styles.textLight]}>
        {label}
      </Text>

      <TextInput
        style={[
          styles.input,
          multiline && styles.textArea,
          isDark ? styles.inputDark : styles.inputLight,
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={isDark ? "#94a3b8" : "#64748b"}
        multiline={multiline}
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
}

function SettingsRow({ title, description, rightText, onPress, danger, isDark }) {
  return (
    <Pressable
      style={[
        styles.settingsRow,
        isDark ? styles.settingsRowDark : styles.settingsRowLight,
        danger && styles.dangerRow,
      ]}
      onPress={onPress}
    >
      <View style={styles.settingsTextBox}>
        <Text
          style={[
            styles.settingsTitle,
            danger ? styles.dangerText : isDark ? styles.textDark : styles.textLight,
          ]}
        >
          {title}
        </Text>

        <Text style={isDark ? styles.mutedTextDark : styles.mutedTextLight}>
          {description}
        </Text>
      </View>

      <Text
        style={[
          styles.settingsRightText,
          danger ? styles.dangerText : isDark ? styles.textDark : styles.textLight,
        ]}
      >
        {rightText}
      </Text>
    </Pressable>
  );
}

export default function App() {
  const [isDark, setIsDark] = useState(false);

  const [name, setName] = useState("Jan Nowak");
  const [email, setEmail] = useState("jan.nowak@example.com");
  const [city, setCity] = useState("Katowice");
  const [bio, setBio] = useState("Student informatyki zainteresowany aplikacjami mobilnymi.");
  const [password, setPassword] = useState("haslo123");

  const [showPassword, setShowPassword] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [isPrivate, setIsPrivate] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  function validateForm() {
    if (name.trim().length === 0) {
      return "Imię nie może być puste.";
    }

    if (!email.includes("@")) {
      return "Adres e-mail musi zawierać znak @.";
    }

    if (bio.length > BIO_LIMIT) {
      return `Bio nie może przekraczać ${BIO_LIMIT} znaków.`;
    }

    return "";
  }

  function saveChanges() {
    const validationError = validateForm();

    if (validationError) {
      setMessage(validationError);
      setMessageType("error");
      return;
    }

    setMessage("Dane profilu zostały zapisane poprawnie.");
    setMessageType("success");
  }

  function logoutUser() {
    setMessage("Użytkownik został wylogowany z aplikacji.");
    setMessageType("success");
  }

  return (
    <SafeAreaView style={[styles.safeArea, isDark ? styles.screenDark : styles.screenLight]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.title, isDark ? styles.textDark : styles.textLight]}>
          Panel użytkownika
        </Text>

        <Text style={isDark ? styles.mutedTextDark : styles.mutedTextLight}>
          Edytuj dane profilu, sprawdź walidację formularza i zmień ustawienia aplikacji.
        </Text>

        <ProfileCard name={name} city={city} bio={bio} isDark={isDark} />

        <View style={[styles.section, isDark ? styles.cardDark : styles.cardLight]}>
          <Text style={[styles.sectionTitle, isDark ? styles.textDark : styles.textLight]}>
            Edycja danych
          </Text>

          <FormInput
            label="Imię"
            value={name}
            onChangeText={setName}
            placeholder="Wpisz imię"
            isDark={isDark}
          />

          <FormInput
            label="E-mail"
            value={email}
            onChangeText={setEmail}
            placeholder="Wpisz adres e-mail"
            isDark={isDark}
          />

          <FormInput
            label="Miasto"
            value={city}
            onChangeText={setCity}
            placeholder="Wpisz miasto"
            isDark={isDark}
          />

          <FormInput
            label="Bio"
            value={bio}
            onChangeText={setBio}
            placeholder="Napisz krótki opis"
            multiline
            isDark={isDark}
          />

          <Text
            style={[
              styles.counter,
              bio.length > BIO_LIMIT ? styles.counterError : styles.counterNormal,
            ]}
          >
            Licznik znaków bio: {bio.length}/{BIO_LIMIT}
          </Text>

          <View style={styles.passwordHeader}>
            <Text style={[styles.label, isDark ? styles.textDark : styles.textLight]}>
              Hasło
            </Text>

            <Pressable onPress={() => setShowPassword(!showPassword)}>
              <Text style={styles.linkText}>
                {showPassword ? "Ukryj" : "Pokaż"}
              </Text>
            </Pressable>
          </View>

          <TextInput
            style={[styles.input, isDark ? styles.inputDark : styles.inputLight]}
            value={password}
            onChangeText={setPassword}
            placeholder="Wpisz hasło"
            placeholderTextColor={isDark ? "#94a3b8" : "#64748b"}
            secureTextEntry={!showPassword}
          />

          <Pressable style={styles.saveButton} onPress={saveChanges}>
            <Text style={styles.saveButtonText}>Zapisz zmiany</Text>
          </Pressable>

          {message.length > 0 && (
            <Text
              style={[
                styles.message,
                messageType === "error" ? styles.errorMessage : styles.successMessage,
              ]}
            >
              {message}
            </Text>
          )}
        </View>

        <View style={[styles.section, isDark ? styles.cardDark : styles.cardLight]}>
          <Text style={[styles.sectionTitle, isDark ? styles.textDark : styles.textLight]}>
            Ustawienia
          </Text>

          <SettingsRow
            title="Powiadomienia"
            description="Informacje o nowych wydarzeniach"
            rightText={notifications ? "Włączone" : "Wyłączone"}
            onPress={() => setNotifications(!notifications)}
            isDark={isDark}
          />

          <SettingsRow
            title="Prywatność"
            description="Widoczność profilu użytkownika"
            rightText={isPrivate ? "Prywatny" : "Publiczny"}
            onPress={() => setIsPrivate(!isPrivate)}
            isDark={isDark}
          />

          <SettingsRow
            title="Ciemny motyw"
            description="Zmiana wyglądu całego ekranu"
            rightText={isDark ? "Tak" : "Nie"}
            onPress={() => setIsDark(!isDark)}
            isDark={isDark}
          />

          <SettingsRow
            title="O aplikacji"
            description="Wersja demonstracyjna panelu"
            rightText="1.0"
            onPress={() => {
              setMessage("Aplikacja demonstracyjna React Native / Expo.");
              setMessageType("success");
            }}
            isDark={isDark}
          />

          <SettingsRow
            title="Wyloguj"
            description="Zakończ bieżącą sesję użytkownika"
            rightText=">"
            onPress={logoutUser}
            danger
            isDark={isDark}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  screenLight: {
    backgroundColor: "#eef2f7",
  },
  screenDark: {
    backgroundColor: "#0f172a",
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
  },
  textLight: {
    color: "#0f172a",
  },
  textDark: {
    color: "#f8fafc",
  },
  mutedTextLight: {
    color: "#475569",
    fontSize: 14,
  },
  mutedTextDark: {
    color: "#cbd5e1",
    fontSize: 14,
  },
  card: {
    borderRadius: 18,
    padding: 16,
    marginTop: 18,
    marginBottom: 16,
    flexDirection: "row",
    borderWidth: 1,
  },
  cardLight: {
    backgroundColor: "#ffffff",
    borderColor: "#e2e8f0",
  },
  cardDark: {
    backgroundColor: "#1e293b",
    borderColor: "#334155",
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#2563eb",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  avatarText: {
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "bold",
  },
  profileTextBox: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },
  bioText: {
    fontSize: 14,
    marginTop: 8,
    lineHeight: 20,
  },
  section: {
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 14,
  },
  inputGroup: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
  },
  inputLight: {
    backgroundColor: "#ffffff",
    borderColor: "#cbd5e1",
    color: "#0f172a",
  },
  inputDark: {
    backgroundColor: "#0f172a",
    borderColor: "#475569",
    color: "#f8fafc",
  },
  textArea: {
    minHeight: 90,
    textAlignVertical: "top",
  },
  counter: {
    fontSize: 13,
    marginBottom: 12,
    fontWeight: "600",
  },
  counterNormal: {
    color: "#2563eb",
  },
  counterError: {
    color: "#dc2626",
  },
  passwordHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  linkText: {
    color: "#2563eb",
    fontWeight: "700",
    marginBottom: 6,
  },
  saveButton: {
    backgroundColor: "#2563eb",
    borderRadius: 12,
    padding: 14,
    marginTop: 16,
  },
  saveButtonText: {
    color: "#ffffff",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 16,
  },
  message: {
    marginTop: 12,
    padding: 12,
    borderRadius: 12,
    fontWeight: "700",
    textAlign: "center",
  },
  errorMessage: {
    backgroundColor: "#fee2e2",
    color: "#b91c1c",
  },
  successMessage: {
    backgroundColor: "#dcfce7",
    color: "#166534",
  },
  settingsRow: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  settingsRowLight: {
    backgroundColor: "#f8fafc",
    borderColor: "#e2e8f0",
  },
  settingsRowDark: {
    backgroundColor: "#0f172a",
    borderColor: "#334155",
  },
  settingsTextBox: {
    flex: 1,
    marginRight: 12,
  },
  settingsTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 3,
  },
  settingsRightText: {
    fontWeight: "bold",
  },
  dangerRow: {
    borderColor: "#fecaca",
  },
  dangerText: {
    color: "#dc2626",
    fontWeight: "bold",
  },
});