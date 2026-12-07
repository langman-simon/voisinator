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

//Made by AI
export default function CreatePublicationPage1() {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(null);
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});

  function clearError(field) {
    setErrors((prev) => ({ ...prev, [field]: null }));
  }

  function openDatePicker() {
    DateTimePickerAndroid.open({
      value: date ?? new Date(),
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
            setDate(result);
            clearError('date');
          },
        });
      },
    });
  }

  function validate() {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Le titre est obligatoire.';
    } else if (title.trim().length > 255) {
      newErrors.title = '255 caractères maximum.';
    }

    if (!date) {
      newErrors.date = 'Choisissez une date et une heure.';
    } else if (date <= new Date()) {
      newErrors.date = 'La date est déjà passée.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // true = everythng is ok
  }

  function handleContinue() {
    if (!validate()) return;
    // Prochaine étape : passer à l'étape 2/3 avec { title, date, description }
    console.log({ title: title.trim(), date, description: description.trim() });
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <ScreenHeader
          title="Créer un événement"
          onBack={() => {}}
          onMenu={() => {}}
        />
        <StepProgress step={1} total={3} />

        <InputField
          label="Titre de la rencontre"
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            clearError('title');
          }}
          placeholder="Saisissez un titre"
          error={errors.title}
        />

        {/* Le Pressable capte l'appui ; pointerEvents="none" empêche le champ de le voler */}
        <Pressable onPress={openDatePicker}>
          <View pointerEvents="none">
            <InputField
              label="Date et heure"
              value={formatDateTime(date)}
              placeholder="Choisissez une date et une heure"
              editable={false}
              error={errors.date}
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
});