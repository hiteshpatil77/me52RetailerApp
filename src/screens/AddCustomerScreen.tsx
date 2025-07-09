import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert, FlatList } from 'react-native';
// import { NativeStackNavigationProp } from "@react-navigation/native-stack"
// import {}
import { Card } from '../components/Card';
import { Text } from '../components/Text';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../theme/ThemeProvider';
import Forms from '../components/Forms';

// type AddCustomerScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;
// type AddCustomerScreenRouteProp = RouteProp<RootStackParamList, 'Home'>;

// interface AddCustomerScreenProps {
//   navigation: AddCustomerScreenNavigationProp; // Navigation prop
//   route: AddCustomerScreenRouteProp; // Route prop
// }

const steps = [
  {
    key: 'personal',
    label: 'Personal Information',
    icon: 'account-circle',
  },
  // {
  //   key: 'device',
  //   label: 'Device Information',
  //   icon: 'cellphone',
  // },
  // {
  //   key: 'loan',
  //   label: 'Loan Details',
  //   icon: 'credit-card',
  // },
  // {
  //   key: 'verification',
  //   label: 'Verification & Uploads',
  //   icon: 'file-document',
  // },
];

export const AddCustomerScreen = ({route, navigation}: any) => {
  const { colors } = useTheme();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: '',
    city: '',
    pincode: '',
    country: '',
    state: '',
    countryCode: 'IN',             // From dropdown (like "+91")
    phoneNumber: '',
    alternateCountryCode: 'IN',    // From dropdown
    alternateNumber: '',
    modelNumber: '',
    imei1: '',
    imei2: '',
    loanByCompany: '',           // From dropdown (dynamic)
    loanCreatedDate: Math.floor(Date.now() / 1000),         // Format: YYYY-MM-DD
    emiDate: Math.floor(Date.now() / 1000),                 // Format: YYYY-MM-DD
    actualPrice: '',
    prepaidPrice: '',
    installmentType: '',         // From dropdown: Daily, Weekly, etc.
    customerPhoto: null,         // URI or file object
    idProof1Photo: null,         // URI or file object
    idProof2Photo: null,         // URI or file object
    termsAndConditions: false,   // checkbox
    signature: null              // Base64 string from signature pad
  });
  const [errors, setErrors] = useState<any>({});
  useEffect(() => {
    if(route.params?.value && route.params?.key){
      console.log("Return to screen with params ", route.params)
      setForm((prev: any) => ({...prev, [route.params.key]: route.params.value}))
    }
  }, [route.params])
  const formStructure = [
    { "name": "name", "label": "Name", "type": "text", "key": "name", "required": true, },
    { "name": "country", "label": "Country", "type": "countrySelection", "key": "country", "required": true },
    { "name": "state", "label": "State", "key": "state", "required": true },
    { "name": "city", "label": "City", "key": "city", "required": true },
    { "name": "pincode", "label": "Pincode", "type": "number", "key": "pincode", "required": true },
    // { "name": "countryCode", "label": "Country Code", "type": "text", "key": "countrycode" },
    { "name": "phoneNumber", "label": "Phone Number", "type": "phonenumber", "key": "phonenumber", "required": true },
    // { "name": "alternateCountryCode", "label": "Alternate Country Code", "type": "text", "key": "alternateCountryCode" },
    { "name": "alternateNumber", "label": "Alternate Number", "type": "phonenumber", "key": "alternateNumber", "required": true },
    { "name": "modelNumber", "label": "Model Number", "type": "text", "key": "modelNumber", "required": true },
    { "name": "imei1", "label": "IMEI 1", "type": "barcode", "key": "imei1", "required": true, "readonly": true },
    { "name": "imei2", "label": "IMEI 2", "type": "barcode", "key": "imei2", "required": true, "readonly": true },
  
    {
      "name": "loanByCompany",
      "label": "Loan by Company Name",
      "type": "dropdown",
      "options": [],  // Fill dynamically
      "key": "loanByCompany", "required": true,
      "multiple": false,
      "listModal": "MODAL",
      "search": true,
      "apiDetails": {}
    },
  
    {
      "name": "loanCreatedDate",
      "label": "Loan Created Date",
      "type": "date",
      "key": "loanCreatedDate", "required": true
    },
    {
      "name": "emiDate",
      "label": "EMI Date",
      "type": "date",
      "key": "emiDate", "required": true
    },
  
    { "name": "actualPrice", "label": "Actual Price", "type": "number", "key": "actualPrice", "required": true },
    { "name": "prepaidPrice", "label": "Prepaid Price", "type": "number", "key": "prepaidPrice", "required": true },
  
    {
      "name": "installmentType",
      "label": "Installment Type",
      "type": "dropdown",
      "options": [{"value": 0, "label": "Daily"}, {"value": 1, "label": "Weekly"}, {"value": 2, "label": "Monthly"}, {"value": 3, "label": "Yearly"}],
      "key": "installmentType", "required": true, "multiple":false
    },
  
    {
      "name": "customerPhoto",
      "label": "Customer Photo",
      "type": "file",
      "accept": "image/*",
      "key": "customerPhoto", "required": true
    },
    {
      "name": "idProof1Photo",
      "label": "ID Proof 1 Photo",
      "type": "file",
      "accept": "image/*",
      "key": "idProof1Photo", "required": true
    },
    {
      "name": "idProof2Photo",
      "label": "ID Proof 2 Photo",
      "type": "file",
      "accept": "image/*",
      "key": "idProof2Photo", "required": true
    },
    {
      "name": "signature",
      "label": "Sign",
      "type": "signaturePad",
      "key": "signature", "required": true
    },
    {
      "name": "termsAndConditions",
      "label": "Check Terms and Conditions",
      "type": "checkbox",
      "key": "termsAndConditions", "required": true
    }
  ]
  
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
    for(let formField of formStructure){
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
        
        <ScrollView keyboardShouldPersistTaps="handled" style={styles.formScroll} contentContainerStyle={{ paddingBottom: 12 }} nestedScrollEnabled>
          {/* {renderFields()} */}
            <Forms formFields={formStructure} formState={form} setFormState={setForm} errors={errors} setErrors={setErrors} />
          
            {/* <View style={styles.termsRow}>
              <TouchableOpacity onPress={() => handleInput('terms', !form.terms)} style={styles.checkbox}>
                <Icon name={form.terms ? 'checkbox-marked' : 'checkbox-blank-outline'} size={22} color={colors.primary} />
              </TouchableOpacity>
              <Text variant="body" style={{ marginLeft: 8 }}>I agree to Terms & Conditions</Text>
            </View> */}
        </ScrollView>
        <View style={styles.buttonRow}>
          <Button variant="secondary" title="Reset Form" onPress={handleReset} style={styles.btn} />
          {/* {step > 0 && (
            <Button variant="neutral" title="Previous" onPress={handlePrev} style={styles.btn} />
          )}
          {step < 3 ? (
            <Button variant="primary" title="Next" onPress={handleNext} style={styles.btn} />
          ) : ( */}
            <Button variant="primary" title="Submit" onPress={handleSubmit} style={styles.btn} />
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
