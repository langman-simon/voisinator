import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import ScreenHeader from '../components/ScreenHeader';
import StepProgress from '../components/StepProgress';
import InputField from '../components/InputField';
import RedButton from '../components/RedButton';
import { formatDateTime } from '../services/dateService';
import { colors } from '../theme/colors';
import { useDraft } from '../context/PublicationDraftContext';

//Made by AI
export default function CreatePublicationPage1({ navigation }) {
  const { draft, updateDraft } = useDraft();
  const [title, setTitle] = useState(draft.title);
  const [startDate, setStartDate] = useState(draft.startDate ?? null);
  const [endDate, setEndDate] = useState(draft.endDate ?? null);
  const [description, setDescription] = useState(draft.description);
  const [errors, setErrors] = useState({});

  function clearError(field) {
    setErrors((prev) => ({ ...prev, [field]: null }));
  }

  function openDatePicker(field, selectedDate) {
    DateTimePickerAndroid.open({
      value: selectedDate ?? new Date(),
      mode: 'date',
      minimumDate: new Date(),
      onChange: (event, selectedDay) => {
        if (event.type !== 'set') return; //user canceled the process
        DateTimePickerAndroid.open({
          value: selectedDay,
          mode: 'time',
          is24Hour: true,
          onChange: (timeEvent, selectedTime) => {
            if (timeEvent.type !== 'set') return;
            const result = new Date(selectedDay);
            result.setHours(selectedTime.getHours(), selectedTime.getMinutes(), 0, 0);
            field === "startDate" ? setStartDate(result) : setEndDate(result);
            clearError(field);
          },
        });
      },
    });
  }

  function validate() {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Champ obligatoire.';
    } else if (title.trim().length > 100) {
      newErrors.title = '100 caractères maximum.';
    }

    if (!startDate) {
      newErrors.startDate = 'Champ obligatoire.';
    } else if (startDate <= new Date()) {
      newErrors.startDate = 'La date est déjà passée.';
    }

    if (!endDate) {
      newErrors.endDate = 'Champ obligatoire.';
    } else if (endDate <= new Date()) {
      newErrors.endDate = 'La date est déjà passée.';
    } else if (endDate <= startDate){
        newErrors.endDate = 'La date de fin est antérieure à la date de début.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // true = everythng is ok
  }

  function handleContinue() {
    if (!validate()) return;
      updateDraft({
        title: title.trim(),
        startDate,
        endDate,
        description: description.trim(),
    });
    navigation.navigate('CreatePublicationPage2');
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <ScreenHeader
          title={draft.editingId ? "Modifier l'événement" : "Créer un événement"}
          onBack={() => navigation.canGoBack() && navigation.goBack()}
          onMenu={() => {}}
        />
        <StepProgress step={1} total={3} />

        <InputField
          label= {errors.title? <Text style={styles.error}>Titre de la rencontre ° {errors.title}</Text>: "Titre de la rencontre"}
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            clearError('title');
          }}
          placeholder="Saisissez un titre"
          error={errors.title}
        />

        <Pressable onPress={() => openDatePicker('startDate', startDate)}>
          <View pointerEvents="none">
            <InputField
              label= {errors.startDate? <Text style={styles.error}>Date et heure de début ° {errors.startDate}</Text>: "Date et heure de début"}
              value={formatDateTime(startDate)}
              placeholder="Choisissez une date et une heure"
              editable={false}
              error={errors.startDate}
            />
          </View>
        </Pressable>

        <Pressable onPress={() => openDatePicker('endDate', endDate)}>
          <View pointerEvents="none">
            <InputField
             label= {errors.endDate? <Text style={styles.error}>Date et heure de fin ° {errors.endDate}</Text>: "Date et heure de fin"}
              value={formatDateTime(endDate)}
              placeholder="Choisissez une date et une heure"
              editable={false}
              error={errors.endDate}
            />
          </View>
        </Pressable>

        <InputField
          label="Description festive"
          value={description}
          onChangeText={setDescription}
          placeholder="Saisissez une description"
          multiline
        />

        <Text style={styles.tip}>
          ✨ Astuce : Ajoutez des émojis pour rendre l'événement invitant !
        </Text>

        <RedButton title="Continuer" onPress={handleContinue} />

        <Text style={styles.note}>
          Vous pourrez prévisualiser avant publication finale.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 32 },
  tip: { color: colors.success, fontSize: 13, marginTop: -4, marginBottom: 8 },
  note: {
    color: colors.subtitle,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 16,
  },
  error: { color: colors.error},
});