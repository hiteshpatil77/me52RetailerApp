import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Card } from '../components/Card';
import { Text } from '../components/Text';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../theme/ThemeProvider';
import Forms from '../components/Forms';

const steps = [
  {
    key: 'personal',
    label: 'Personal Information',
    icon: 'account-circle',
  },
  {
    key: 'device',
    label: 'Device Information',
    icon: 'cellphone',
  },
  {
    key: 'loan',
    label: 'Loan Details',
    icon: 'credit-card',
  },
  {
    key: 'verification',
    label: 'Verification & Uploads',
    icon: 'file-document',
  },
];

export const AddCustomerScreen = () => {
  const { colors } = useTheme();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    // Step 1
    name: '',
    phone: '',
    dob: '',
    // Step 2
    deviceModel: '',
    imei: '',
    purchaseDate: '',
    // Step 3
    loanAmount: '',
    tenure: '',
    emi: '',
    // Step 4
    pan: '',
    aadhar: '',
    upload: '',
    terms: false,
  });
  const [errors, setErrors] = useState<any>({});

  // Field configs for each step
  const stepFields = [
    // [
      { key: 'name', label: 'Full Name', icon: 'account', keyboardType: 'default', required: true },
      { key: 'phone', label: 'Phone Number', icon: 'phone', keyboardType: 'phone-pad', required: true, validator: (v: any) => /^\d{10}$/.test(v) },
      { key: 'dob', label: 'Date of Birth', icon: 'calendar', keyboardType: 'default', required: true },
    // ],
    // [
      { key: 'deviceModel', label: 'Device Model', icon: 'cellphone', keyboardType: 'default', required: true },
      { key: 'imei', label: 'IMEI Number', icon: 'barcode', keyboardType: 'number-pad', required: true, validator: (v: any) => /^\d{15}$/.test(v) },
      { key: 'purchaseDate', label: 'Purchase Date', icon: 'calendar', keyboardType: 'default', required: true },
    // ],
    // [
      { key: 'loanAmount', label: 'Loan Amount', icon: 'currency-inr', keyboardType: 'number-pad', required: true },
      { key: 'tenure', label: 'Tenure (months)', icon: 'calendar-clock', keyboardType: 'number-pad', required: true },
      { key: 'emi', label: 'EMI', icon: 'cash', keyboardType: 'number-pad', required: true },
    // ],
    // [
      { key: 'pan', label: 'PAN Number', icon: 'card-account-details', keyboardType: 'default', required: true },
      { key: 'aadhar', label: 'Aadhar Number', icon: 'card-account-details-outline', keyboardType: 'number-pad', required: true },
      { key: 'upload', label: 'Upload Documents', icon: 'file-upload', keyboardType: 'default', required: false },
      // { key: 'terms', label: 'I agree to Terms & Conditions', icon: 'file-upload', keyboardType: 'default', required: false },
    // ],
  ];

  const handleInput = (key: string, value: string | boolean) => {
    setForm((prev: any) => ({ ...prev, [key]: value }));
    setErrors((prev: any) => ({ ...prev, [key]: undefined }));
  };

  const handleReset = () => {
    // const fields = stepFields[step].map(f => f.key);
    // setForm((prev: any) => ({ ...prev, ...Object.fromEntries(fields.map(k => [k, ''])) }));
    // setErrors((prev: any) => ({ ...prev, ...Object.fromEntries(fields.map(k => [k, undefined])) }));
  };

  // const validateStep = () => {
  //   const fields = stepFields[step];
  //   let valid = true;
  //   let newErrors: any = {};
  //   fields.forEach((f: any) => {
  //     const value = (form as Record<string,any>)[f.key];
  //     if (f.required && !value) {
  //       newErrors[f.key] = 'Required';
  //       valid = false;
  //     } else if (f.validator && value && !f.validator(value)) {
  //       newErrors[f.key] = 'Invalid';
  //       valid = false;
  //     }
  //   });
  //   setErrors((prev: any) => ({ ...prev, ...newErrors }));
  //   return valid;
  // };

  const handleNext = () => {
    // if (validateStep()) setStep(s => s + 1);
  };

  const handlePrev = () => {};

  const handleSubmit = () => {
    // if (!form.terms) return;
    let err = false
    for(let formField of stepFields){
      if(formField.required){
        if(!form[formField.key as keyof typeof form]){
          setErrors((prev: any) => ({...prev, [formField.key]: `${formField.label} is required`}))
          err = true
        }else{
          setErrors((prev: any) => ({...prev, [formField.key]: null}))
          err = false
        }
      }
    }
    if(err) return
    // if (validateStep()) {
    console.log("Form data ", form)
      // TODO: submit form data
      Alert.alert('Customer added!');
    // }
  };

  // const renderFields = () => (
  //   // stepFields[step].map((f: any) => (
  //   //   <Input
  //   //     key={f.key}
  //   //     value={(form as Record<string, any>)[f.key]}
  //   //     onChangeText={v => handleInput(f.key, v)}
  //   //     label={f.label}
  //   //     // leftIcon={<Icon name={f.icon} size={20} color={colors.primary} />}
  //   //     // keyboardType={f.keyboardType}
  //   //     error={errors[f.key]}
  //   //     style={{ marginBottom: 12 }}
  //   //   />
  //   // ))
  // );

  return (
    <View style={styles.root}>
      <Card style={styles.card}>
        <View style={styles.headerRow}>
          <Icon name={steps[step].icon} size={28} color={colors.primary} style={{ marginRight: 8 }} />
          <Text variant="heading" style={styles.headerText}>{steps[step].label}</Text>
        </View>
        <ScrollView style={styles.formScroll} contentContainerStyle={{ paddingBottom: 12 }}>
          {/* {renderFields()} */}
            <Forms formFields={stepFields} formState={form} setFormState={setForm} errors={errors} setErrors={setErrors} />
          
            <View style={styles.termsRow}>
              <TouchableOpacity onPress={() => handleInput('terms', !form.terms)} style={styles.checkbox}>
                <Icon name={form.terms ? 'checkbox-marked' : 'checkbox-blank-outline'} size={22} color={colors.primary} />
              </TouchableOpacity>
              <Text variant="body" style={{ marginLeft: 8 }}>I agree to Terms & Conditions</Text>
            </View>
        </ScrollView>
        <View style={styles.buttonRow}>
          <Button variant="secondary" title="Reset Form" onPress={handleReset} style={styles.btn} />
          {/* {step > 0 && (
            <Button variant="neutral" title="Previous" onPress={handlePrev} style={styles.btn} />
          )}
          {step < 3 ? (
            <Button variant="primary" title="Next" onPress={handleNext} style={styles.btn} />
          ) : ( */}
            <Button variant="primary" title="Submit" onPress={handleSubmit} style={styles.btn} disabled={!form.terms} />
          {/* )} */}
        </View>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF8E1',
    padding: 12,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    padding: 18,
    borderRadius: 20,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  formScroll: {
    maxHeight: '85%',
    minHeight: 120,
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginTop: 8,
    bottom: '-25%',
    marginBottom: 15,
  },
  checkbox: {
    padding: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    gap: 8,
  },
  btn: {
    flex: 1,
    marginHorizontal: 2,
  },
});
