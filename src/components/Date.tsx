import RNDateTimePicker, {
  DateTimePickerAndroid,
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import { useTheme } from '../theme/ThemeProvider';
import {
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface DatePickerProps {
  value: number;
  error?: string;
  label?: string;
  onChangeText: (value: number) => void;
  style?: ViewStyle;
}

const Datepicker = ({
  value,
  error,
  label,
  onChangeText,
  style,
}: DatePickerProps) => {
  const { colors, theme } = useTheme();

  const onDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    onChangeText(event.nativeEvent.timestamp / 1000);
  };

  const openDatePicker = (pickerMode: any) => {
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: new Date(value * 1000),
        onChange: onDateChange,
        mode: pickerMode,
        is24Hour: true,
        maximumDate: new Date(),
        minimumDate: new Date(new Date().setFullYear(2025, 0, 1))
      });
    }
  };

  let selectedDate = '';

  if (value) {
    const dateValue = new Date(value * 1000);
    const date = dateValue.getDate().toString().padStart(2, '0');
    const month = (dateValue.getMonth() + 1).toString().padStart(2, '0');
    const year = dateValue.getFullYear().toString().padStart(2, '0');
    selectedDate = `${date}/${month}/${year}`;
  }

  return (
    <View style={[style]}>
      {label && (
        <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      )}
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => openDatePicker('date')}
        style={[styles.datecontainer]}
      >
        <TextInput
          value={selectedDate}
          readOnly
          style={[
            styles.input,
            {
              backgroundColor: theme === 'dark' ? '#232323' : '#FFF',
              color: colors.text,
              borderColor: error ? colors.error : colors.border,
              shadowColor: theme === 'dark' ? colors.primary : undefined,
            },
          ]}
          placeholder={`Enter ${label}`}
        />
        <Icon
          name="calendar"
          size={30}
          color={colors.primary}
          style={[styles.icon]}
        />
      </TouchableOpacity>
      {error && <Text style={[{ color: colors.error }]}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    marginBottom: 6,
    fontWeight: '600',
    fontSize: 15,
  },
  input: {
    borderRadius: 10,
    borderWidth: 1.5,
    padding: 12,
    fontSize: 16,
    marginBottom: 2,
    width: '100%',
  },
  datecontainer: {
    flexDirection: 'row',
  },
  icon: {
    zIndex: 100,
    position: 'absolute',
    right: '5%',
    top: '25%',
  },
});

export default Datepicker;
