import React, { useState, memo } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import {
  Text,
  TextInput,
  Button,
  Divider,
  ProgressBar,
  Portal,
  Dialog,
  Checkbox,
} from 'react-native-paper';
import { Dropdown } from 'react-native-element-dropdown';
import DateTimePicker from '@react-native-community/datetimepicker';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useRoute, useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PRIMARY = '#bfcc25';
const TEXT_BLACK = '#111827';
const TEXT_GRAY = '#6b7280';
const BG_WHITE = '#FFFFFF';
const BORDER_COLOR = '#E5E7EB';

const gradeData = [
  { label: 'Grade 1', value: '1' },
  { label: 'Grade 2', value: '2' },
  { label: 'Grade 3', value: '3' },
  { label: 'Grade 4', value: '4' },
  { label: 'Grade 5', value: '5' },
  { label: 'Grade 6', value: '6' },
  { label: 'Grade 7', value: '7' },
];

const statusData = [
  { label: 'Passed', value: 'passed' },
  { label: 'Failed', value: 'failed' },
];

// --- MOVED OUTSIDE TO PREVENT RE-RENDERING FOCUS LOSS ---
const CustomInput = (props) => (
  <TextInput
    mode="outlined"
    outlineColor={BORDER_COLOR}
    activeOutlineColor={PRIMARY}
    style={[styles.input, props.style]}
    outlineStyle={{ borderRadius: 4 }}
    textColor={TEXT_BLACK}
    placeholderTextColor={TEXT_GRAY}
    {...props}
  />
);

const CustomDropdown = ({ label, data, value, onChange, placeholder }) => (
  <View style={styles.dropdownContainer}>
    <Text style={styles.dropdownLabel}>{label}</Text>
    <Dropdown
      style={styles.dropdown}
      placeholderStyle={styles.placeholderStyle}
      selectedTextStyle={styles.selectedTextStyle}
      data={data}
      labelField="label"
      valueField="value"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  </View>
);

const SchoolAdmission = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { school } = route.params || { school: { name: 'Orbit Academy' } };

  // UI STATE
  const [step, setStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [datePickerConfig, setDatePickerConfig] = useState({ visible: false, index: null });

  // STEP 1 INDIVIDUAL STATES
  const [fatherName, setFatherName] = useState('');
  const [fatherNRC, setFatherNRC] = useState('');
  const [fatherPhone, setFatherPhone] = useState('');
  const [fatherJob, setFatherJob] = useState('');

  const [motherName, setMotherName] = useState('');
  const [motherNRC, setMotherNRC] = useState('');
  const [motherPhone, setMotherPhone] = useState('');
  const [motherJob, setMotherJob] = useState('');

  const [residenceAddress, setResidenceAddress] = useState('');
  const [stayWithGuardian, setStayWithGuardian] = useState(false);
  const [guardianName, setGuardianName] = useState('');
  const [guardianNRC, setGuardianNRC] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [guardianJob, setGuardianJob] = useState('');
  const [guardianAddress, setGuardianAddress] = useState('');

  // STEP 2 ARRAY STATE
  const [students, setStudents] = useState([{
    id: Date.now(), name: '', dob: new Date(), nationality: '', passportID: '',
    applyingForGrade: '', previousGrade: '', previousGradeStatus: '', previousSchool: '',
    hasSibling: false, siblingName: '', siblingGrade: '', siblingClass: ''
  }]);

  // STEP 3 STATES
  const [emergencyPhone1, setEmergencyPhone1] = useState('');
  const [emergencyPhone2, setEmergencyPhone2] = useState('');

  // STEP 4 STATES
  const [rulesRead, setRulesRead] = useState(false);
  const [parentConsent, setParentConsent] = useState(false);
  const [studentConsent, setStudentConsent] = useState(false);

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    } else {
      const finalSubmission = {
        schoolName: school.name,
        father: { fatherName, fatherNRC, fatherPhone, fatherJob },
        mother: { motherName, motherNRC, motherPhone, motherJob },
        residence: { residenceAddress, stayWithGuardian, guardianName, guardianNRC, guardianPhone, guardianJob, guardianAddress },
        students: students,
        emergency: { emergencyPhone1, emergencyPhone2 },
        consent: { rulesRead, parentConsent, studentConsent }
      };
      console.log("FINAL SUBMISSION:", JSON.stringify(finalSubmission, null, 2));
      setShowSuccess(true);
    }
  };

  const handleBack = () => {
    if (step === 1) navigation.navigate('ParentChooseSchool');
    else setStep(step - 1);
  };

  const updateStudent = (index, field, value) => {
    const newStudents = [...students];
    newStudents[index][field] = value;
    setStudents(newStudents);
  };

  const applicationSuccess = () => {
   setShowSuccess(false);
   navigation.navigate('ParentQueue')
  };

  const addStudent = () => {
    setStudents([...students, {
      id: Date.now(), name: '', dob: new Date(), nationality: '', passportID: '',
      applyingForGrade: '', previousGrade: '', previousGradeStatus: '', previousSchool: '',
      hasSibling: false, siblingName: '', siblingGrade: '', siblingClass: ''
    }]);
  };

  const removeStudent = (index) => {
    if (students.length > 1) setStudents(students.filter((_, i) => i !== index));
  };

  const onDateChange = (event, selectedDate) => {
    setDatePickerConfig({ ...datePickerConfig, visible: false });
    if (selectedDate && datePickerConfig.index !== null) {
      updateStudent(datePickerConfig.index, 'dob', selectedDate);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={'#bfcc25'} />

      <View style={styles.headerContainer}>
        <Text style={styles.brandText}>{school.name.toUpperCase()}</Text>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>Admission</Text>
          <Text style={styles.stepIndicator}>Step {step} of 5</Text>
        </View>
        <ProgressBar progress={step / 5} color={PRIMARY} style={styles.progressBar} />
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

          {step === 1 && (
            <View>
              <Text style={styles.sectionHeading}>Parent / Guardian Information</Text>
              <Text style={styles.subLabel}>FATHER'S DETAILS</Text>
              <CustomInput label="Full Name" value={fatherName} onChangeText={setFatherName} />
              <CustomInput label="NRC Number" value={fatherNRC} onChangeText={setFatherNRC} />
              <CustomInput label="Phone Number" value={fatherPhone} onChangeText={setFatherPhone} keyboardType="phone-pad" />
              <CustomInput label="Occupation" value={fatherJob} onChangeText={setFatherJob} />

              <Divider style={{ marginVertical: 20 }} />

              <Text style={styles.subLabel}>MOTHER'S DETAILS</Text>
              <CustomInput label="Full Name" value={motherName} onChangeText={setMotherName} />
              <CustomInput label="NRC Number" value={motherNRC} onChangeText={setMotherNRC} />
              <CustomInput label="Phone Number" value={motherPhone} onChangeText={setMotherPhone} keyboardType="phone-pad" />
              <CustomInput label="Occupation" value={motherJob} onChangeText={setMotherJob} />

              <Divider style={{ marginVertical: 20 }} />

              <Text style={styles.subLabel}>RESIDENCE & GUARDIAN</Text>
              <CustomInput label="Complete Home Address" value={residenceAddress} onChangeText={setResidenceAddress} multiline numberOfLines={5} style={styles.textArea} />

              <TouchableOpacity style={styles.checkboxRow} onPress={() => setStayWithGuardian(!stayWithGuardian)}>
                <Checkbox status={stayWithGuardian ? 'checked' : 'unchecked'} color={PRIMARY} />
                <Text style={styles.checkboxLabel}>Student stays with a Guardian</Text>
              </TouchableOpacity>

              {stayWithGuardian && (
                <View>
                  <CustomInput label="Guardian Name" value={guardianName} onChangeText={setGuardianName} />
                  <CustomInput label="Guardian NRC" value={guardianNRC} onChangeText={setGuardianNRC} />
                  <CustomInput label="Guardian Phone" value={guardianPhone} onChangeText={setGuardianPhone} keyboardType="phone-pad" />
                  <CustomInput label="Guardian Occupation" value={guardianJob} onChangeText={setGuardianJob} />
                  <CustomInput label="Guardian Address" value={guardianAddress} onChangeText={setGuardianAddress} multiline numberOfLines={4} style={styles.textAreaSmall} />
                </View>
              )}
            </View>
          )}

          {step === 2 && (
            <View>
              <Text style={styles.sectionHeading}>Student Details</Text>
              {students.map((student, index) => (
                <View key={student.id} style={styles.studentSection}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={styles.studentLabel}>STUDENT #{index + 1}</Text>
                    {students.length > 1 && (
                      <TouchableOpacity onPress={() => removeStudent(index)}>
                        <Text style={{ color: 'red', fontWeight: 'bold', fontSize: 12 }}>REMOVE</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                  <CustomInput label="Full Name" value={student.name} onChangeText={v => updateStudent(index, 'name', v)} />
                  <View style={styles.row}>
                    <TouchableOpacity style={{ flex: 1, marginRight: 8 }} onPress={() => setDatePickerConfig({ visible: true, index })}>
                      <View pointerEvents="none">
                        <CustomInput label="Date of Birth" value={student.dob.toLocaleDateString()} editable={false} />
                      </View>
                    </TouchableOpacity>
                    <View style={{ flex: 1, marginLeft: 8 }}><CustomInput label="Nationality" value={student.nationality} onChangeText={v => updateStudent(index, 'nationality', v)} /></View>
                  </View>
                  <CustomInput label="NRC / Passport Number" value={student.passportID} onChangeText={v => updateStudent(index, 'passportID', v)} />
                  <CustomDropdown label="Applying For Grade" data={gradeData} value={student.applyingForGrade} onChange={item => updateStudent(index, 'applyingForGrade', item.value)} placeholder="Select Grade" />
                  <CustomInput label="Last School Attended" value={student.previousSchool} onChangeText={v => updateStudent(index, 'previousSchool', v)} />
                  <View style={styles.row}>
                    <View style={{ flex: 1, marginRight: 8 }}>
                      <CustomDropdown label="Previous Grade" data={gradeData} value={student.previousGrade} onChange={item => updateStudent(index, 'previousGrade', item.value)} placeholder="Grade" />
                    </View>
                    <View style={{ flex: 1, marginLeft: 8 }}>
                      <CustomDropdown label="Status" data={statusData} value={student.previousGradeStatus} onChange={item => updateStudent(index, 'previousGradeStatus', item.value)} placeholder="Result" />
                    </View>
                  </View>
                  <TouchableOpacity style={styles.checkboxRow} onPress={() => updateStudent(index, 'hasSibling', !student.hasSibling)}>
                    <Checkbox status={student.hasSibling ? 'checked' : 'unchecked'} color={PRIMARY} />
                    <Text style={styles.checkboxLabel}>Has Sibling at this school?</Text>
                  </TouchableOpacity>
                  {student.hasSibling && (
                    <View>
                      <CustomInput label="Sibling Name" value={student.siblingName} onChangeText={v => updateStudent(index, 'siblingName', v)} />
                      <CustomDropdown label="Sibling Grade" data={gradeData} value={student.siblingGrade} onChange={item => updateStudent(index, 'siblingGrade', item.value)} placeholder="Select Grade" />
                      <CustomInput label="Sibling Class" value={student.siblingClass} onChangeText={v => updateStudent(index, 'siblingClass', v)} />
                    </View>
                  )}
                  {index < students.length - 1 && <Divider style={styles.studentDivider} />}
                </View>
              ))}
              <Button mode="text" icon="plus" onPress={addStudent} textColor={PRIMARY}>ADD ANOTHER CHILD</Button>
            </View>
          )}

          {step === 3 && (
            <View>
              <Text style={styles.sectionHeading}>Emergency Contact</Text>
              <Text style={styles.subLabel}>CONTACT 1 PHONE</Text>
              <CustomInput label="Phone Number" value={emergencyPhone1} onChangeText={setEmergencyPhone1} keyboardType="phone-pad" />
              <Text style={styles.subLabel}>CONTACT 2 PHONE</Text>
              <CustomInput label="Phone Number" value={emergencyPhone2} onChangeText={setEmergencyPhone2} keyboardType="phone-pad" />
            </View>
          )}

          {step === 4 && (
            <View>
              <Text style={styles.sectionHeading}>Rules & Consent</Text>
              <View style={''}>
                <Text style={styles.rulesHeader}>1. School Rules</Text>
                <Text style={styles.rulesText}>I agree to ensure the student follows all school policies regarding attendance and conduct.</Text>
                <TouchableOpacity style={styles.checkboxRow} onPress={() => setRulesRead(!rulesRead)}>
                  <Checkbox status={rulesRead ? 'checked' : 'unchecked'} color={PRIMARY} />
                  <Text style={styles.checkboxLabel}>I accept the school rules.</Text>
                </TouchableOpacity>
                <Divider style={styles.reviewDivider} />
                <TouchableOpacity style={styles.checkboxRow} onPress={() => setParentConsent(!parentConsent)}>
                  <Checkbox status={parentConsent ? 'checked' : 'unchecked'} color={PRIMARY} />
                  <Text style={styles.checkboxLabel}>Parent/Guardian Consent Signature</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.checkboxRow} onPress={() => setStudentConsent(!studentConsent)}>
                  <Checkbox status={studentConsent ? 'checked' : 'unchecked'} color={PRIMARY} />
                  <Text style={styles.checkboxLabel}>Student Acknowledgment Signature</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* STEP 5: FULL COMPREHENSIVE REVIEW */}
          {step === 5 && (
            <View>
              <Text style={styles.sectionHeading}>Review & Submit</Text>
              <View style={styles.reviewBlock}>
                <Text style={styles.reviewLabel}>FATHER'S INFO</Text>
                <Text style={styles.reviewValue}>{fatherName || '-'}</Text>
                <Text style={styles.reviewValue}>NRC: {fatherNRC || '-'}</Text>
                <Text style={styles.reviewValue}>Ph: {fatherPhone || '-'}</Text>
                <Text style={styles.reviewValue}>Job: {fatherJob || '-'}</Text>

                <Divider style={styles.reviewDivider} />

                <Text style={styles.reviewLabel}>MOTHER'S INFO</Text>
                <Text style={styles.reviewValue}>{motherName || '-'}</Text>
                <Text style={styles.reviewValue}>NRC: {motherNRC || '-'}</Text>
                <Text style={styles.reviewValue}>Ph: {motherPhone || '-'}</Text>
                <Text style={styles.reviewValue}>Job: {motherJob || '-'}</Text>

                <Divider style={styles.reviewDivider} />

                <Text style={styles.reviewLabel}>RESIDENCE</Text>
                <Text style={styles.reviewValue}>{residenceAddress || '-'}</Text>
                {stayWithGuardian && (
                  <>
                    <Text style={[styles.reviewLabel, {marginTop: 10}]}>GUARDIAN INFO</Text>
                    <Text style={styles.reviewValue}>{guardianName || '-'}</Text>
                    <Text style={styles.reviewValue}>NRC: {guardianNRC || '-'}</Text>
                    <Text style={styles.reviewValue}>Ph: {guardianPhone || '-'}</Text>
                    <Text style={styles.reviewValue}>Address: {guardianAddress || '-'}</Text>
                  </>
                )}

                <Divider style={styles.reviewDivider} />

                <Text style={styles.reviewLabel}>STUDENTS ({students.length})</Text>
                {students.map((s, i) => (
                  <View key={i} style={{marginBottom: 10}}>
                    <Text style={styles.reviewValue}>• {s.name || 'Unnamed'}</Text>
                    <Text style={[styles.reviewValue, {fontSize: 12, color: TEXT_GRAY, marginLeft: 10}]}>
                      Grade: {s.applyingForGrade || '-'} | DOB: {s.dob.toLocaleDateString()}
                    </Text>
                    <Text style={[styles.reviewValue, {fontSize: 12, color: TEXT_GRAY, marginLeft: 10}]}>
                      NRC/Passport: {s.passportID || '-'} | Nation: {s.nationality || '-'}
                    </Text>
                  </View>
                ))}

                <Divider style={styles.reviewDivider} />

                <Text style={styles.reviewLabel}>EMERGENCY CONTACTS</Text>
                <Text style={styles.reviewValue}>Ph 1: {emergencyPhone1 || '-'}</Text>
                <Text style={styles.reviewValue}>Ph 2: {emergencyPhone2 || '-'}</Text>
              </View>
            </View>
          )}

          {datePickerConfig.visible && (
            <DateTimePicker
              value={students[datePickerConfig.index].dob}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={onDateChange}
            />
          )}

        </ScrollView>
      </KeyboardAvoidingView>

      <View style={styles.footer}>
        <View style={styles.footerRow}>
          <Button mode="outlined" onPress={handleBack} style={styles.backBtn} textColor={TEXT_GRAY}>{step === 1 ? "CANCEL" : "BACK"}</Button>
          <Button mode="contained" onPress={handleNext} style={styles.mainBtn} buttonColor={PRIMARY}>{step === 5 ? "SUBMIT" : "CONTINUE"}</Button>
        </View>
      </View>

      <Portal>
        {/* <Dialog visible={showSuccess} onDismiss={() => setShowSuccess(false)} style={styles.dialog}> */}
          <Dialog visible={showSuccess} style={styles.dialog}>
          <Dialog.Title style={{ fontWeight: '700' }}>Success</Dialog.Title>
          <Dialog.Content><Text style={{ color: TEXT_GRAY }}>Application sent successfully!</Text></Dialog.Content>
          <Dialog.Actions>
            <Button onPress={applicationSuccess} textColor={PRIMARY}>Continue</Button>
            </Dialog.Actions>
        </Dialog>
      </Portal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { 
    flex: 1, 
    backgroundColor: BG_WHITE 
  },
  headerContainer: { 
    paddingHorizontal: wp(6), 
    paddingTop: hp(2), 
    paddingBottom: hp(1.2) 
  },
  headerTop: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center' 
  },
  brandText: { 
    color: PRIMARY, 
    fontWeight: 'bold', 
    fontSize: wp(2.8), 
    letterSpacing: 1, 
    marginBottom: hp(0.5) 
  },
  headerTitle: { 
    fontSize: wp(6), 
    fontWeight: '800', 
    color: TEXT_BLACK 
  },
  stepIndicator: { 
    fontSize: wp(3.2), 
    color: TEXT_GRAY, 
    fontWeight: '600' 
  },
  progressBar: { 
    height: hp(0.4), 
    marginTop: hp(1.8), 
    backgroundColor: '#F3F4F6' 
  },
  scrollContent: { 
    paddingHorizontal: wp(6), 
    paddingTop: hp(4), 
    paddingBottom: hp(15) 
  },
  sectionHeading: { 
    fontSize: wp(5.5), 
    fontWeight: '700', 
    marginBottom: hp(2.5), 
    color: TEXT_BLACK 
  },
  subLabel: { 
    fontSize: wp(3), 
    fontWeight: '800', 
    color: TEXT_GRAY, 
    letterSpacing: 1, 
    marginBottom: hp(1.5), 
    marginTop: hp(1.2) 
  },
  input: { 
    marginBottom: hp(1.8), 
    backgroundColor: BG_WHITE 
  },
  textArea: { 
    minHeight: hp(15), 
    textAlignVertical: 'top' 
  },
  textAreaSmall: { 
    minHeight: hp(10), 
    textAlignVertical: 'top' 
  },
  row: { 
    flexDirection: 'row', 
    marginBottom: hp(0.5) 
  },
  dropdownContainer: { 
    marginBottom: hp(1.8) 
  },
  dropdownLabel: { 
    fontSize: wp(3), 
    fontWeight: '700', 
    color: TEXT_GRAY, 
    marginBottom: hp(0.5), 
    marginLeft: wp(1) 
  },
  dropdown: { 
    height: hp(6), 
    borderColor: BORDER_COLOR, 
    borderWidth: 1, 
    borderRadius: wp(1), 
    paddingHorizontal: wp(2), 
    backgroundColor: BG_WHITE 
  },
  placeholderStyle: { 
    fontSize: wp(4), 
    color: TEXT_GRAY 
  },
  selectedTextStyle: { 
    fontSize: wp(4), 
    color: TEXT_BLACK 
  },
  checkboxRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginVertical: hp(1), 
    marginLeft: wp(-2) 
  },
  checkboxLabel: { 
    fontSize: wp(3.5), 
    color: TEXT_BLACK, 
    fontWeight: '500' 
  },
  guardianBox: { 
    backgroundColor: '#F9FAFB', 
    padding: wp(4), 
    borderRadius: wp(2), 
    marginTop: hp(1.2), 
    borderWidth: 1, 
    borderColor: BORDER_COLOR 
  },
  studentSection: { 
    marginBottom: hp(1.2) 
  },
  studentLabel: { 
    fontSize: wp(3), 
    fontWeight: 'bold', 
    color: PRIMARY, 
    marginBottom: hp(1.2) 
  },
  studentDivider: { 
    marginVertical: hp(2.5), 
    borderStyle: 'dashed', 
    borderWidth: 0.5, 
    borderColor: BORDER_COLOR 
  },
  footer: { 
    position: 'absolute', 
    bottom: 0, 
    width: '100%', 
    padding: wp(6), 
    backgroundColor: BG_WHITE, 
    borderTopWidth: 1, 
    borderTopColor: '#F3F4F6' 
  },
  footerRow: { 
    flexDirection: 'row', 
    gap: wp(2.5),
    marginBottom:hp('5%')
  },
  backBtn: { 
    flex: 1, 
    borderRadius: wp(1) 
  },
  mainBtn: { 
    flex: 2, 
    borderRadius: wp(1), 
    height: hp(6), 
    justifyContent: 'center' 
  },
  dialog: { 
    backgroundColor: BG_WHITE, 
    borderRadius: wp(2) 
  },
  rulesContainer: { 
    backgroundColor: '#F9FAFB', 
    padding: wp(4), 
    borderRadius: wp(2), 
    borderWidth: 1, 
    borderColor: BORDER_COLOR 
  },
  rulesHeader: { 
    fontWeight: '700', 
    color: TEXT_BLACK, 
    marginBottom: hp(1), 
    fontSize: wp(4) 
  },
  rulesText: { 
    color: TEXT_GRAY, 
    lineHeight: hp(2.8), 
    fontSize: wp(3.5), 
    marginBottom: hp(1.2) 
  },
  reviewBlock: { 
    padding: wp(0.5), 
    backgroundColor: 'white', 
    marginBottom: hp(2.5) 
  },
  reviewLabel: { 
    fontSize: wp(3), 
    fontWeight: '800', 
    color: PRIMARY, 
    marginBottom: hp(0.6) 
  },
  reviewValue: { 
    fontSize: wp(3.8), 
    fontWeight: '600', 
    color: TEXT_BLACK, 
    marginBottom: hp(0.2) 
  },
  reviewDivider: { 
    marginVertical: hp(1.8) 
  }
});

export default SchoolAdmission;