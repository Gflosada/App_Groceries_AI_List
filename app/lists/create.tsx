import { router } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";

import { Screen } from "@/components/layout/Screen";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { spacing } from "@/constants/theme";
import { useGroceryListStore } from "@/store/grocery-list-store";

export default function CreateListScreen() {
  const [name, setName] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const createList = useGroceryListStore((state) => state.createList);

  const handleCreate = async () => {
    if (name.trim().length < 2) {
      Alert.alert("Name your list", "Use at least two characters.");
      return;
    }

    setIsSaving(true);
    try {
      createList(name.trim());
      router.replace("/(tabs)/lists");
    } catch (error) {
      Alert.alert("List was not created", error instanceof Error ? error.message : "Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Screen>
      <View style={styles.root}>
        <AppText variant="h1" weight="bold">
          New grocery list
        </AppText>
        <TextField label="List name" value={name} onChangeText={setName} placeholder="Weekly staples" />
        <Button loading={isSaving} onPress={handleCreate}>
          Create list
        </Button>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  root: {
    paddingTop: spacing.xl,
    gap: spacing.lg
  }
});
