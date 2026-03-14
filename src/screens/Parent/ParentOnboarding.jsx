import React, { useState } from 'react';
import { StyleSheet, View, Image, ScrollView } from 'react-native';
import { Text, TextInput, Button, RadioButton, Checkbox } from 'react-native-paper';

const PRIMARY_COLOR = '#bfcc25';

const ParentOnboarding = () => {
  const [relationship, setRelationship] = useState('Father');
  const [childrenLivingWith, setChildrenLivingWith] = useState('Both Parents');
  const [guardianInfo, setGuardianInfo] = useState({
    name: '',
    relation: '',
    phone: '',
    email: '',
    nationality: '',
    business: '',
    address: '',
  });
  const [authorizedPerson, setAuthorizedPerson] = useState({
    name: '',
    gender: '',
    job: '',
    phone: '',
  });
  const [heardAbout, setHeardAbout] = useState({
    wordOfMouth: false,
    website: false,
    facebook: false,
    other: false,
    otherText: '',
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={require('../../../assets/Logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.stepText}>Step 1 of 3</Text>
        <Text style={styles.title}>Parent / Guardian Information</Text>
        <Text style={styles.subtitle}>
          Please provide your details to continue
        </Text>
      </View>

      {/* Father & Mother Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Father’s Information</Text>
        <TextInput label="Full Name" style={styles.input} outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
        <TextInput label="Nationality" style={styles.input} outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
        <TextInput label="Phone" style={styles.input} keyboardType="phone-pad" outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
        <TextInput label="Email" style={styles.input} keyboardType="email-address" outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
        <TextInput label="Passport Number" style={styles.input} outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
        <TextInput label="Company/Business" style={styles.input} outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
        <TextInput label="Position/Title" style={styles.input} outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
        <TextInput label="Home Address" style={styles.input} multiline numberOfLines={2} outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mother’s Information</Text>
        <TextInput label="Full Name" style={styles.input} outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
        <TextInput label="Nationality" style={styles.input} outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
        <TextInput label="Phone" style={styles.input} keyboardType="phone-pad" outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
        <TextInput label="Email" style={styles.input} keyboardType="email-address" outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
        <TextInput label="Passport Number" style={styles.input} outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
        <TextInput label="Company/Business" style={styles.input} outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
        <TextInput label="Position/Title" style={styles.input} outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
        <TextInput label="Home Address" style={styles.input} multiline numberOfLines={2} outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
      </View>

      {/* Relationship */}
      <Text style={styles.label}>Relationship to Child</Text>
      <RadioButton.Group onValueChange={setRelationship} value={relationship}>
        <View style={styles.radioRow}>
          <RadioButton value="Father" /><Text style={styles.radioLabel}>Father</Text>
          <RadioButton value="Mother" /><Text style={styles.radioLabel}>Mother</Text>
          <RadioButton value="Guardian" /><Text style={styles.radioLabel}>Guardian</Text>
        </View>
      </RadioButton.Group>

      {/* Children Living With */}
      <Text style={styles.label}>Children are living with</Text>
      <RadioButton.Group onValueChange={setChildrenLivingWith} value={childrenLivingWith}>
        <View style={styles.radioRow}>
          <RadioButton value="Both Parents" /><Text style={styles.radioLabel}>Both Parents</Text>
          <RadioButton value="Father" /><Text style={styles.radioLabel}>Father</Text>
          <RadioButton value="Mother" /><Text style={styles.radioLabel}>Mother</Text>
          <RadioButton value="Guardian" /><Text style={styles.radioLabel}>Guardian</Text>
        </View>
      </RadioButton.Group>

      {/* Guardian Info */}
      {relationship === 'Guardian' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Guardian Information</Text>
          <TextInput label="Full Name" style={styles.input} outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
          <TextInput label="Relation to Child" style={styles.input} outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
          <TextInput label="Nationality" style={styles.input} outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
          <TextInput label="Phone" style={styles.input} keyboardType="phone-pad" outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
          <TextInput label="Email" style={styles.input} keyboardType="email-address" outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
          <TextInput label="Company/Business" style={styles.input} outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
          <TextInput label="Home Address" style={styles.input} multiline numberOfLines={2} outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
        </View>
      )}

      {/* Authorized Person */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Authorized Person</Text>
        <TextInput label="Full Name" style={styles.input} outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
        <Text style={styles.label}>Gender</Text>
        <RadioButton.Group onValueChange={(val) => setAuthorizedPerson({...authorizedPerson, gender: val})} value={authorizedPerson.gender}>
          <View style={styles.radioRow}>
            <RadioButton value="Male" /><Text style={styles.radioLabel}>Male</Text>
            <RadioButton value="Female" /><Text style={styles.radioLabel}>Female</Text>
            <RadioButton value="Other" /><Text style={styles.radioLabel}>Other</Text>
          </View>
        </RadioButton.Group>
        <TextInput label="Job / Position" style={styles.input} outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
        <TextInput label="Phone" style={styles.input} keyboardType="phone-pad" outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />
      </View>

      {/* Heard About MIS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>How did you hear about MIS?</Text>
        <View style={styles.checkboxRow}>
          <Checkbox status={heardAbout.wordOfMouth ? 'checked' : 'unchecked'} onPress={() => setHeardAbout({...heardAbout, wordOfMouth: !heardAbout.wordOfMouth})} />
          <Text style={styles.checkboxLabel}>Word of Mouth</Text>

          <Checkbox status={heardAbout.website ? 'checked' : 'unchecked'} onPress={() => setHeardAbout({...heardAbout, website: !heardAbout.website})} />
          <Text style={styles.checkboxLabel}>Website</Text>

          <Checkbox status={heardAbout.facebook ? 'checked' : 'unchecked'} onPress={() => setHeardAbout({...heardAbout, facebook: !heardAbout.facebook})} />
          <Text style={styles.checkboxLabel}>Facebook</Text>

          <Checkbox status={heardAbout.other ? 'checked' : 'unchecked'} onPress={() => setHeardAbout({...heardAbout, other: !heardAbout.other})} />
          <Text style={styles.checkboxLabel}>Other</Text>
        </View>
        {heardAbout.other && <TextInput label="Please specify" style={styles.input} outlineColor="#ddd" activeOutlineColor={PRIMARY_COLOR} />}
      </View>

      {/* Continue Button */}
      <Button mode="contained" style={styles.continueButton} contentStyle={styles.continueButtonContent} labelStyle={styles.continueButtonLabel} onPress={() => {}}>
        Continue
      </Button>
    </ScrollView>
  );
};

export default ParentOnboarding;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { paddingHorizontal: 24, paddingBottom: 40 },
  logoContainer: { alignItems: 'center', marginTop: 40, marginBottom: 16 },
  logo: { width: 90, height: 90 },
  header: { marginBottom: 24 },
  stepText: { fontSize: 13, color: PRIMARY_COLOR, fontWeight: '600', marginBottom: 6 },
  title: { fontSize: 22, fontWeight: '700', color: '#000', marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#777' },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#000', marginBottom: 12 },
  input: { backgroundColor: '#fff', marginBottom: 12 },
  label: { fontSize: 14, fontWeight: '600', color: '#444', marginBottom: 6 },
  radioRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 12 },
  radioLabel: { fontSize: 14, color: '#444', marginRight: 16 },
  checkboxRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 12, marginBottom: 12 },
  checkboxLabel: { fontSize: 14, color: '#444', marginRight: 16 },
  continueButton: { borderRadius: 10, backgroundColor: PRIMARY_COLOR },
  continueButtonContent: { height: 52 },
  continueButtonLabel: { fontSize: 15, fontWeight: '600', color: '#000' },
});
