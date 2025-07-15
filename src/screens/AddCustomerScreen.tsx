import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert, FlatList, Modal, ActivityIndicator } from 'react-native';
// import { NativeStackNavigationProp } from "@react-navigation/native-stack"
// import ""
import { Card } from '../components/Card';
import { Text } from '../components/Text';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../theme/ThemeProvider';
import Forms from '../components/Forms';
import { useAuth } from '../context/AuthContext';
import { addCustomer, deleteCustomer, getCustomerDetails, uploadCustomerProof } from '../services/customer';
import { keyLink } from '../services/keys';
import { addDevice } from '../services/devices';
import { addLoan } from '../services/loan';
import { CountryCode, getCountryCallingCode, parsePhoneNumberFromString } from 'libphonenumber-js';
import { SCREENS } from '../navigation/AppNavigator';
import Loader from '../components/Loader';
import Overlay from '../components/Overlat';
import { getCountryCodeFromCallCode } from '../utility/helpers';

// type AddCustomerScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;
// type AddCustomerScreenRouteProp = RouteProp<RootStackParamList, 'Home'>;

// interface AddCustomerScreenProps {
//   navigation: AddCustomerScreenNavigationProp; // Navigation prop
//   route: AddCustomerScreenRouteProp; // Route prop
// }

type STATUS = "LOADING" | "SUCCESS" | "ERROR"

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
  const { users } = useAuth()
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<STATUS>("SUCCESS")
  const [screen, setScreen] = useState("add")
  const [form, setForm] = useState({
    name: '',
    email: '',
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
    signature: null,             // Base64 string from signature pad
    'loan.id_proof': '',
    'loan.photo': '',
    'loan.signature': '',
     keyType: '',
     noOfEmis: 0,
     'loanPrice': ''
  });
  const [errors, setErrors] = useState<any>("");
  const addUserId = useRef(null)
  // let formStructure = [
  //   { "name": "name", "label": "Name", "type": "text", "key": "name", "required": true, },
  //   { "name": "email", "label": "Email", "type": "text", "key": "email", "required": true, },
  //   { "name": "country", "label": "Country", "type": "countrySelection", "key": "country", "required": true },
  //   { "name": "state", "label": "State", "key": "state", "required": true },
  //   { "name": "city", "label": "City", "key": "city", "required": true },
  //   { "name": "pincode", "label": "Pincode", "type": "number", "key": "pincode", "required": true },
  //   // { "name": "countryCode", "label": "Country Code", "type": "text", "key": "countrycode" },
  //   { "name": "phoneNumber", "label": "Phone Number", "type": "phonenumber", "key": "phoneNumber", "required": true },
  //   // { "name": "alternateCountryCode", "label": "Alternate Country Code", "type": "text", "key": "alternateCountryCode" },
  //   { "name": "alternateNumber", "label": "Alternate Number", "type": "phonenumber", "key": "alternateNumber", "required": true },
  //   { "name": "modelNumber", "label": "Model Number", "type": "text", "key": "modelNumber", "required": true },
  //   { "name": "imei1", "label": "IMEI 1", "type": "barcode", "key": "imei1", "required": true, "readonly": false, "iconReadonly": false },
  //   { "name": "imei2", "label": "IMEI 2", "type": "barcode", "key": "imei2", "required": true, "readonly": false, "iconReadonly": false },
  
  //   {
  //     "name": "loanByCompany",
  //     "label": "Loan by Company Name",
  //     "type": "dropdown",
  //     "options": [],  // Fill dynamically
  //     "key": "loanByCompany", "required": true,
  //     "multiple": false,
  //     "listModal": "MODAL",
  //     "search": true,
  //     "apiDetails": ""
  //   },
    
  //   {
  //     "name": "keyType",
  //     "label": "Key Type",
  //     "type": "dropdown",
  //     "key": "keyType",
  //     "options": [],
  //     "required": true,
  //     "multiple": false,
  //     "apiDetails": {
  //       "key": "keyType"
  //     }
  //   },
  
  //   {
  //     "name": "loanCreatedDate",
  //     "label": "Loan Created Date",
  //     "type": "date",
  //     "key": "loanCreatedDate", "required": true
  //   },
  //   {
  //     "name": "emiDate",
  //     "label": "EMI Date",
  //     "type": "date",
  //     "key": "emiDate", "required": true
  //   },
  
  //   { "name": "actualPrice", "label": "Actual Price", "type": "number", "key": "actualPrice", "required": true },
  //   { "name": "prepaidPrice", "label": "Prepaid Price", "type": "number", "key": "prepaidPrice", "required": true },
  //   { "name": "loanPrice", "label": "Loan Price", "type": "number", "key": "loanPrice", "required": true },
  //   {
  //     "name": "installmentType",
  //     "label": "Installment Type",
  //     "type": "dropdown",
  //     "options": [{"value": "daily", "label": "Daily"}, {"value": "weekly", "label": "Weekly"}, {"value": "monthly", "label": "Monthly"}, {"value": "yearly", "label": "Yearly"}],
  //     "key": "installmentType", "required": true, "multiple":false
  //   },
    
  //   { "name": "noOfEmis", "label": "No. of EMI", "type": "number", "key": "noOfEmis", "required": true },
  
  //   {
  //     "name": "customerPhoto",
  //     "label": "Customer Photo",
  //     "type": "file",
  //     "accept": "image/*",
  //     "key": "customerPhoto", "required": true
  //   },
  //   {
  //     "name": "idProof1Photo",
  //     "label": "ID Proof 1 Photo",
  //     "type": "file",
  //     "accept": "image/*",
  //     "key": "idProof1Photo", "required": true
  //   },
  //   {
  //     "name": "idProof2Photo",
  //     "label": "ID Proof 2 Photo",
  //     "type": "file",
  //     "accept": "image/*",
  //     "key": "idProof2Photo", "required": true
  //   },
  //   {
  //     "name": "signature",
  //     "label": "Sign",
  //     "type": "signaturePad",
  //     "key": "signature", "required": true
  //   },
  //   {
  //     "name": "termsAndConditions",
  //     "label": "Check Terms and Conditions",
  //     "type": "checkbox",
  //     "key": "termsAndConditions", "required": true
  //   }
  // ]
  let formStructure = [
    {
      name: "name",
      label: "Name",
      type: "text",
      key: "name",
      required: true,
      value: "",
      errors: ""
    },
        {
      name: "email",
      label: "Email",
      type: "text",
      key: "email",
      required: true,
      value: "",
      errors: ""
        },
      
    {
      name: "country",
      label: "Country",
      type: "countrySelection",
      key: "country",
      required: true,
      value: {
        country: "",
            state: "",
          city: "",
      },
      errors: {
        country: "",
        state: "",
        city: ""
      }
    },
    // {
    //   name: "state",
    //   label: "State",
    //   key: "state",
    //   required: true,
    //   value: "",
    //   errors: ""
    // },
    // {
    //   name: "city",
    //   label: "City",
    //   key: "city",
    //   required: true,
    //   value: "",
    //   errors: ""
    // },
        {
      name: "pincode",
      label: "Pincode",
      type: "number",
      key: "pincode",
      required: true,
      value: "",
      errors: ""
    },
    {
      name: "phoneNumber",
      label: "Phone Number",
      type: "phonenumber",
      key: "phoneNumber",
      required: true,
      value: {
        countryCode: "IN",
        
        phoneNumber: "",
        
      },
      errors: ""
    },
    {
      name: "alternateNumber",
      label: "Alternate Number",
      type: "phonenumber",
      key: "alternateNumber",
      required: true,
      value: {
        alternateCountryCode: "IN",
        alternateNumber: "",
      },
      errors: ""
    },
    {
      name: "modelNumber",
      label: "Model Number",
      type: "text",
      key: "modelNumber",
      required: true,
      value: "",
      errors: ""
    },
    {
      name: "imei1",
      label: "IMEI 1",
      type: "barcode",
      key: "imei1",
      required: true,
      readonly: false,
      iconReadonly: false,
      value: "",
      errors: ""
    },
    {
      name: "imei2",
      label: "IMEI 2",
      type: "barcode",
      key: "imei2",
      required: true,
      readonly: false,
      iconReadonly: false,
      value: "",
      errors: ""
    },
    {
      name: "loanByCompany",
      label: "Loan by Company Name",
      type: "dropdown",
      options: [],
      key: "loanByCompany",
      required: true,
      multiple: false,
      listModal: "MODAL",
      search: true,
      apiDetails: {},
      value: "",
      errors: ""
    },
    {
      name: "keyType",
      label: "Key Type",
      type: "dropdown",
      key: "keyType",
      options: [],
      required: true,
      multiple: false,
      apiDetails: { key: "keyType" },
      value: "",
      errors: ""
    },
    {
      name: "loanCreatedDate",
      label: "Loan Created Date",
      type: "date",
      key: "loanCreatedDate",
      required: true,
      value: Math.floor(Date.now() / 1000),
      errors: ""
    },
    {
      name: "emiDate",
      label: "EMI Date",
      type: "date",
      key: "emiDate",
      required: true,
      value: Math.floor(Date.now() / 1000),
      errors: ""
    },
    {
      name: "actualPrice",
      label: "Actual Price",
      type: "number",
      key: "actualPrice",
      required: true,
      value: "",
      errors: ""
    },
    {
      name: "prepaidPrice",
      label: "Prepaid Price",
      type: "number",
      key: "prepaidPrice",
      required: true,
      value: "",
      errors: ""
    },
    {
      name: "loanPrice",
      label: "Loan Price",
      type: "number",
      key: "loanPrice",
      required: true,
      value: "",
      errors: ""
      },
    {
      name: "installmentType",
      label: "Installment Type",
      type: "dropdown",
      options: [
        { value: "daily", label: "Daily" },
        { value: "weekly", label: "Weekly" },
        { value: "monthly", label: "Monthly" },
        { value: "yearly", label: "Yearly" },
      ],
      key: "installmentType",
      required: true,
      multiple: false,
      value: "",
      errors: ""
    },
    {
      name: "noOfEmis",
      label: "No. of EMI",
      type: "number",
      key: "noOfEmis",
      required: true,
      value: "",
      errors: ""
     },
    {
      name: "customerPhoto",
      label: "Customer Photo",
      type: "file",
      accept: "image/*",
      key: "customerPhoto",
      required: true,
      value: "",
      errors: ""
    },
    {
      name: "idProof1Photo",
      label: "ID Proof 1 Photo",
      type: "file",
      accept: "image/*",
      key: "idProof1Photo",
      required: true,
      value: "",
      errors: ""
    },
    {
      name: "idProof2Photo",
      label: "ID Proof 2 Photo",
      type: "file",
      accept: "image/*",
      key: "idProof2Photo",
      required: true,
      value: "",
      errors: ""
    },
    {
      name: "signature",
      label: "Sign",
      type: "signaturePad",
      key: "signature",
      required: true,
      value: "",
      errors: ""
    },
    {
      name: "termsAndConditions",
      label: "Check Terms and Conditions",
      type: "checkbox",
      key: "termsAndConditions",
      required: true,
      value: "",
      errors: ""
    },
  ];
  
  const [formFieldStructure, setFormFieldStructure] = useState(formStructure)
  const users_data = [
    {fekey: "name", bekey: "name"}, 
    {fekey: "email", bekey: "email"},
    {fekey: "countryCode", bekey: "phone_country_code"},
    {fekey: "phoneNumber", bekey: "phone"},
    {fekey: "alternateCountryCode", bekey: "alternate_phone_country_code"},
    {fekey: "alternateNumber", bekey: "alternate_phone"},
    {fekey: "country", bekey: "country"},
    {fekey: "state", bekey: "state"},
    {fekey: "city", bekey: "city"},
    {fekey: "pincode", bekey: "pincode"}
  ]
  
  const device_data = [
    {fekey: "modelNumber", bekey: "model_number"},
    {fekey: "imei1", bekey: "imei1"},
    {fekey: "imei2", bekey: "imei2"},
    //Add key and user
  ]
  
  const loan_data = [
    {fekey: "loan.signature", bekey: "signature"},
    {fekey: "loan.id_proof", bekey: "id_proof"},
    {fekey: "loan.photo", bekey: "photo"},
    {fekey: "termsAndConditions", bekey: "terms_and_conditions"},
    {fekey: "loanCreatedDate", bekey: "loan_date"},
    {fekey: "emiDate", bekey: "emi_date"},
    {fekey: "actualPrice", bekey: "actual_price"},
    {fekey: "prepaidPrice", bekey: "down_payment"},
    {fekey: "loan_price", bekey: "loan_price"},
    {fekey: "noOfEmis", bekey: "no_of_emis"},
    {fekey: "loanPrice", bekey: "loan_price"},
    {fekey: "installmentType", bekey: "installment_type"}
  ]
  
  const allowedFieldToEdit = ["name", "phoneNumber"]
  
  useEffect(() => {
    let mounted = true
    console.log("Return to screen with params ", route.params)
    if(route.params?.value && route.params?.key){
      setForm((prev: any) => ({...prev, [route.params.key]: route.params.value}))
    }
    
    if(route.params?.data && route.params?.value){
      if(route.params?.value === 'update'){
        //Call Add API
        console.log("Calling load customer api")
        setScreen(route.params?.value)
        loadCustomerDetails(route.params?.data, mounted)
        
      }
    }
    return () => {
      mounted = false
    }
  }, [route.params])
  
  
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
    console.log("Form values are here ", formFieldStructure)
  };

  // const validateStep = () => {
  //   const fields = stepFields[step];
  //   let valid = true;
  //   let newErrors: any = "";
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

  const handlePrev = () => "";

  const loadCustomerDetails = async (data: any, mounted: boolean) => {
    if(mounted){
      try {
       setStatus("LOADING")
       const response = await getCustomerDetails({id: data._id}, users.token)
       console.log("Response of customer details ", response)
       
       const loanDetails = response.data.loan
       const deviceDetails = response.data.device
       const formDetails:Record<string, any> = {}
       
       for(let udata of users_data){
        if(["countryCode", "alternateCountryCode"].includes(udata['fekey'])){
          formDetails[udata['fekey']] = getCountryCodeFromCallCode(response.data[udata['fekey']])
        }else{
          formDetails[udata['fekey']] = response.data[udata['bekey']]
        }
       }
       
       for(let ldata of loan_data){
        if(["emiDate", "loanCreatedDate"].includes(ldata['fekey'])){
          const date = new Date(loanDetails[ldata['bekey']])
          const epochtime = Math.floor(date.getTime() / 1000) + 19800
          formDetails[ldata['fekey']] = epochtime
        }else{
          formDetails[ldata['fekey']] = loanDetails[ldata['bekey']].toString()
        }
       }
       formDetails['signature'] = loanDetails['signature']
       formDetails['idProof1Photo'] = loanDetails['id_proof']
       formDetails['customerPhoto'] = loanDetails['photo']
       
       for(let ddata of device_data){
         formDetails[ddata['fekey']] = deviceDetails[ddata['bekey']]
       }
       formStructure = formStructure.filter((formStruct) => formStruct.key !== "termsAndConditions")
       formStructure.forEach((formS) => {
        if(allowedFieldToEdit.includes(formS.key)){
          formS["readonly"] = false
        }else if(formS.type == "barcode"){
          formS["iconReadonly"] = true
        }
        else {
          formS["readonly"] = true
        }
        if(formS.key === "country"){
          formS.value = { country: formDetails['country'], state: formDetails['state'], city: formDetails['city'] } 
        }else if(formS.key === "phoneNumber"){
          formS.value = {countryCode: formDetails["countryCode"], phoneNumber: formDetails["phoneNumber"]}
        }else if(formS.key === "alternateNumber"){
          formS.value = { alternateCountryCode: formDetails["alternateCountryCode"], alternateNumber: formDetails["alternateNumber"]}
        }else{
          formS.value = formDetails[formS.key]
        }
       })
       console.log("Form details is here ", formStructure)
      //  setForm(formDetails as typeof form)
       setFormFieldStructure(formStructure)
       setStatus("SUCCESS")
      } catch (error) {
        setStatus("ERROR")
      }
    }
  }
  
  const addCustomers = async () => {
    try {
      let err = false
      let form: any = {}
      for(let formF of formFieldStructure){
        if(typeof formF.value === "object" && !["customerPhoto", "idProof1Photo", "idProof2Photo", "signature"].includes(formF.key)){
          console.log("Add customer formFFF ", formF)
          form = {...form, ...formF.value}
        }else{
          form[formF.key] = formF.value
        }
      }
      console.log("Add customer form ", form)
      for(let formField of formFieldStructure){
        if(formField.required && formField.type !== 'file' && formField.type !== 'signaturePad' && formField.key !== 'termsAndConditions'){
          if(!form[formField.key as keyof typeof form]){
            setErrors((prev: any) => ({...prev, [formField.key]: `${formField.label} is required`}))
            err = true
          }else{
            setErrors((prev: any) => ({...prev, [formField.key]: null}))
          }
        }
        if(["phoneNumber", "alternateNumber"].includes(formField.key)){
          const parseNumber = parsePhoneNumberFromString(form[formField.key as keyof typeof form] as string, form[(formField.key === "phoneNumber" ? "countryCode": "alternateCountryCode") as keyof typeof form] as CountryCode)
          if(parseNumber && !parseNumber.isValid()){
            setErrors((prev: any) => ({...prev, [formField.key]: `${formField.label} is not valid`}))
            err = true
          }else{
            setErrors((prev: any) => ({...prev, [formField.key]: null}))
          }
          
          
        }
        
        if(formField.key === "pincode"){
          const pincodeValue = form["pincode"]
          if(pincodeValue.length !== 6){
            setErrors((prev: any) => ({...prev, "pincode": `${formField.label} should of 6 digits`}))
            err = true
          }else{
            setErrors((prev: any) => ({...prev, "pincode": null}))
          }
        }
        
      }
      console.log("Error status ", err)
      if(err) return
      
      
      for(let formField of formStructure){
        if(formField.required && (formField.type === 'file' || formField.key === 'termsAndConditions' || formField.type === 'signaturePad')){
          if(!form[formField.key as keyof typeof form]){
            Alert.alert(`${formField.key === 'termsAndConditions' ? '' : 'Upload'} ${formField.label}`)
            return
          }
        }
      }
      // if (validateStep()) {
      setStatus("LOADING")
      //Upload id photo 1
      const uploadedPhotoId1 = await uploadCustomerProof({file: form['idProof1Photo'] as unknown as File}, users.token)
      if(uploadedPhotoId1){
        form['loan.id_proof'] = uploadedPhotoId1.data.secure_url
        console.log("Uploaded Id proof")
      }
      //Upload id photo 2
      //Upload customer photo
      const customerPhoto = await uploadCustomerProof({file: form['customerPhoto'] as unknown as File}, users.token)
      if(customerPhoto){
        form['loan.photo'] = customerPhoto.data.secure_url
        console.log("Uploaded customer photo")
      }
      //Upload signature
      // const signatureBlob = await fetch(form['signature'] as unknown as RequestInfo).then(res => res.blob())
      // console.log("Signatur blob ", signatureBlob)
      const signatureBlob = (form['signature'] as unknown as string).replace(/^data:image\/\w+;base64,/, '');
      const signatureFile = {
        uri: `data:image/jpeg;base64,${signatureBlob}`, // might not work with fetch
        fileName: `${form['name']}.jpg`,
        type: 'image/png',
      }
      const signatureUpload = await uploadCustomerProof({file: signatureFile as unknown as File}, users.token)
      if(signatureUpload){
        form['loan.signature'] = signatureUpload.data.secure_url
        console.log("uploaded signature")
      }
      
      console.log("Form data ", form)
      
      
      //Create user
      const addUserData: Record<string, any> = {}
      for(let user_data of users_data){
        if(user_data['fekey'] === 'countryCode' || user_data['fekey'] === 'alternateCountryCode'){
          addUserData[user_data['bekey']] = getCountryCallingCode(form[user_data['fekey'] as keyof typeof form] as CountryCode)
        }else if((user_data['fekey'] === 'city' && form[user_data['fekey']] === 'no_city') || (user_data['fekey'] === 'state' && form[user_data['fekey']] === 'no_state')){
          addUserData[user_data['bekey']] = ''
        }
        else{
          addUserData[user_data['bekey']] = form[user_data['fekey'] as keyof typeof form]
        }
      }
      addUserData['parent'] = users.id
      addUserData['type'] = "customer"
      console.log("Add user data ", addUserData)
      const customerAdded = await addCustomer({data: addUserData}, users.token)
      console.log("Added user data ", customerAdded)
      if(customerAdded){
        addUserId.current = customerAdded.data._id
      }
      
      //Update keys
      // console.log("Update key ", {user: customerAdded.data._id, keytype: form['keyType']})
      const updateKey = await keyLink({user: customerAdded.data._id, keytype: form['keyType']}, users.token)
      console.log("Updated key ", updateKey)
      //Create Device
      const addDeviceData: Record<string, any> = {}
      for(let dev_data of device_data){
        addDeviceData[dev_data['bekey']] = form[dev_data['fekey'] as keyof typeof form]
      }
      addDeviceData['key'] = updateKey.data.keyId
      addDeviceData['user'] = customerAdded.data._id
      console.log("Add device data ", addDeviceData)
      const deviceAdded = await addDevice({data: addDeviceData}, users.token)
      console.log("Added device data ", deviceAdded)
      //Create loan
      const addLoanData: Record<string, any> = {}
      for(let l_data of loan_data){
        if(l_data['bekey'] === 'emi_date' || l_data['bekey'] === 'loan_date'){
          const date = form[l_data['fekey'] as keyof typeof form]
          const dateObj = new Date((date as number) * 1000)
          addLoanData[l_data['bekey']] = `${dateObj.getFullYear().toString().padStart(2, "0")}-${(dateObj.getMonth() + 1).toString().padStart(2, "0")}-${dateObj.getDate().toString().padStart(2, "0")}`
        }else{
          addLoanData[l_data['bekey']] = form[l_data['fekey'] as keyof typeof form]
        }
      }
      addLoanData['device'] = deviceAdded.data._id
      console.log("Add loan data ", addLoanData)
      const loanAdded = await addLoan({data: addLoanData}, users.token)
      console.log("Add loan data ", loanAdded)
        // TODO: submit form data
        setStatus("SUCCESS")
        Alert.alert('Customer', 'Customer Add', [{
          text: "Ok",
          onPress: () => {
            navigation.navigate(SCREENS.AdminDashboard)
          }
        }]);
      // }
    } catch (error) {
      console.log("Error while submitting form ", error, addUserId)
      setStatus("ERROR")
      Alert.alert('Customer adding failed. Please try again...')
      if(addUserId.current){
        await deleteCustomer({_id: addUserId.current}, users.token)
        addUserId.current = null
      }
    }
  }
  
  const handleSubmit = async () => {
    // if (!form.terms) return;
    await addCustomers()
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
  
  // if(status === "LOADING"){
  //   return (
      
  //   )
  // }

  return (
    <View style={styles.root}>
      {(status === "LOADING" && screen == "update") && <Loader center={true} />}
      {(status === "SUCCESS" || screen == "add") && <Card style={styles.card}>
        <View style={styles.headerRow}>
          <Icon name={steps[step].icon} size={28} color={colors.primary} style={{ marginRight: 8 }} />
          <Text variant="heading" style={styles.headerText}>{steps[step].label}</Text>
        </View>
        {(status === "LOADING" && screen == "add") && (
          // <Modal
          //   transparent={true}
          //   animationType="fade"
          //   visible={status == "LOADING"}
          //   onRequestClose={() => ""}>
          //   <View style={styles.overlay}>
          //     <View style={styles.loaderContainer}>
          //       <ActivityIndicator size="large" color="#ffffff" />
          //     </View>
          //   </View>
          // </Modal>
          <Overlay>
            <Loader center={true}/>
          </Overlay>
        )}
        {/* <ScrollView keyboardShouldPersistTaps="handled" style={styles.formScroll} contentContainerStyle={{ paddingBottom: 12 }} nestedScrollEnabled> */}
          {/* {renderFields()} */}
          <View style={styles.formScroll}>
            <Forms formFields={formFieldStructure} formState={form} setFormState={setFormFieldStructure} errors={errors} setErrors={setErrors} />
          </View>
          
            {/* <View style={styles.termsRow}>
              <TouchableOpacity onPress={() => handleInput('terms', !form.terms)} style={styles.checkbox}>
                <Icon name={form.terms ? 'checkbox-marked' : 'checkbox-blank-outline'} size={22} color={colors.primary} />
              </TouchableOpacity>
              <Text variant="body" style={{ marginLeft: 8 }}>I agree to Terms & Conditions</Text>
            </View> */}
        {/* </ScrollView> */}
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
      </Card>}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    // backgroundColor: '#FFF8E1',
    // padding: 12,
  },
  card: {
    flex: 1,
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
    flex: 1,
    // maxHeight: '85%',
    // minHeight: 120,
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
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)', // semi-transparent dark
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderContainer: {
    padding: 20,
    backgroundColor: '#000',
    borderRadius: 10,
  },
});
