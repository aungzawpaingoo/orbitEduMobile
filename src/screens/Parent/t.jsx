import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, Alert } from 'react-native';
import { Text, TextInput, Button, RadioButton, Checkbox, Divider } from 'react-native-paper';

const PRIMARY_COLOR = '#2563eb';
const SECONDARY_COLOR = '#7c3aed';
const BACKGROUND_COLOR = '#f8fafc';
const CARD_BACKGROUND = '#ffffff';

export default function AdmissionWizardScreen() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    student: {
      firstName: '',
      middleName: '',
      lastName: '',
      preferredName: '',
      gender: '',
      dob: '',
      ageYears: '',
      ageMonths: '',
      placeOfBirth: '',
      nationality: '',
      religion: '',
      passportNrc: '',
      lastGradeCompleted: '',
      yearAppliedFor: '',
      languages: {
        first: { name: '', level: '' },
        second: { name: '', level: '' },
        other: { name: '', level: '' },
      },
      siblingAtMIS: {
        has: false,
        name: '',
        year: '',
      },
      schoolsAttended: [
        { school: '', grade: '', from: '', to: '', language: '' },
      ],
    },

    parents: {
      father: {
        name: '',
        nationality: '',
        phone: '',
        email: '',
        passport: '',
        company: '',
        position: '',
        address: '',
      },
      mother: {
        name: '',
        nationality: '',
        phone: '',
        email: '',
        passport: '',
        company: '',
        position: '',
        address: '',
      },
      livingWith: '',
      guardian: {
        name: '',
        relation: '',
        nationality: '',
        phone: '',
        email: '',
        business: '',
        address: '',
      },
      authorizedPerson: {
        name: '',
        gender: '',
        job: '',
        phone: '',
      },
      heardAbout: {
        wordOfMouth: false,
        website: false,
        facebook: false,
        other: false,
        otherText: '',
      },
      signature: {
        parentName: '',
        studentName: '',
        class: '',
        date: '',
      },
    },

    medical: {
      conditions: '',
      otherCondition: { has: false, details: '' },
      learningDifficulty: { has: false, details: '' },
      allergies: { has: false, details: '' },
      medication: { has: false, details: '' },
      contagious: { has: false, details: '' },
      glassesHearingAid: { has: false, details: '' },
      lastEyeTest: '',
      emergencyConsent: false,
      parentSignature: '',
      date: '',
    },
  });

  const update = (path, value) => {
    setFormData(prev => {
      const copy = JSON.parse(JSON.stringify(prev));
      let ref = copy;
      path.forEach((p, i) => {
        if (i === path.length - 1) ref[p] = value;
        else ref = ref[p];
      });
      return copy;
    });
  };

  /* ================= STEP 1 ================= */
  const renderStudentStep = () => (
    <>
      <Text style={styles.sectionTitle}>Student Information</Text>

      <View style={styles.card}>
        <Text style={styles.subtitle}>Personal Details</Text>

        <View style={styles.row}>
          <TextInput
            label="First Name *"
            style={[styles.input, { flex: 1 }]}
            mode="outlined"
            value={formData.student.firstName}
            onChangeText={v => update(['student', 'firstName'], v)}
          />
          <TextInput
            label="Middle Name"
            style={[styles.input, { flex: 1 }]}
            mode="outlined"
            value={formData.student.middleName}
            onChangeText={v => update(['student', 'middleName'], v)}
          />
        </View>

        <View style={styles.row}>
          <TextInput
            label="Last Name *"
            style={[styles.input, { flex: 1 }]}
            mode="outlined"
            value={formData.student.lastName}
            onChangeText={v => update(['student', 'lastName'], v)}
          />
          <TextInput
            label="Preferred Name"
            style={[styles.input, { flex: 1 }]}
            mode="outlined"
            value={formData.student.preferredName}
            onChangeText={v => update(['student', 'preferredName'], v)}
          />
        </View>

        <Text style={styles.label}>Gender *</Text>
        <RadioButton.Group
          onValueChange={v => update(['student', 'gender'], v)}
          value={formData.student.gender}
        >
          <View style={styles.radioGroup}>
            <View style={styles.radioItem}>
              <RadioButton value="Male" color={PRIMARY_COLOR} />
              <Text>Male</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton value="Female" color={PRIMARY_COLOR} />
              <Text>Female</Text>
            </View>
          </View>
        </RadioButton.Group>

        <TextInput
          label="Date of Birth (DD/MM/YYYY) *"
          style={styles.input}
          mode="outlined"
          value={formData.student.dob}
          onChangeText={v => update(['student', 'dob'], v)}
        />

        <View style={styles.row}>
          <TextInput
            label="Age (Years) *"
            style={[styles.input, { flex: 1 }]}
            mode="outlined"
            keyboardType="numeric"
            value={formData.student.ageYears}
            onChangeText={v => update(['student', 'ageYears'], v)}
          />
          <TextInput
            label="Months"
            style={[styles.input, { flex: 1 }]}
            mode="outlined"
            keyboardType="numeric"
            value={formData.student.ageMonths}
            onChangeText={v => update(['student', 'ageMonths'], v)}
          />
        </View>

        <TextInput
          label="Place of Birth"
          style={styles.input}
          mode="outlined"
          value={formData.student.placeOfBirth}
          onChangeText={v => update(['student', 'placeOfBirth'], v)}
        />

        <TextInput
          label="Nationality *"
          style={styles.input}
          mode="outlined"
          value={formData.student.nationality}
          onChangeText={v => update(['student', 'nationality'], v)}
        />

        <TextInput
          label="Religion"
          style={styles.input}
          mode="outlined"
          value={formData.student.religion}
          onChangeText={v => update(['student', 'religion'], v)}
        />

        <TextInput
          label="Passport / NRC No *"
          style={styles.input}
          mode="outlined"
          value={formData.student.passportNrc}
          onChangeText={v => update(['student', 'passportNrc'], v)}
        />

        <Divider style={styles.divider} />

        <Text style={styles.subtitle}>Academic Information</Text>

        <TextInput
          label="Last Grade Completed *"
          style={styles.input}
          mode="outlined"
          value={formData.student.lastGradeCompleted}
          onChangeText={v => update(['student', 'lastGradeCompleted'], v)}
        />

        <TextInput
          label="Year Applied For *"
          style={styles.input}
          mode="outlined"
          value={formData.student.yearAppliedFor}
          onChangeText={v => update(['student', 'yearAppliedFor'], v)}
        />

        <Divider style={styles.divider} />

        <Text style={styles.subtitle}>Languages</Text>

        <TextInput
          label="First Language"
          style={styles.input}
          mode="outlined"
          value={formData.student.languages.first.name}
          onChangeText={v => update(['student', 'languages', 'first', 'name'], v)}
        />

        <TextInput
          label="Second Language"
          style={styles.input}
          mode="outlined"
          value={formData.student.languages.second.name}
          onChangeText={v => update(['student', 'languages', 'second', 'name'], v)}
        />

        <TextInput
          label="Other Language"
          style={styles.input}
          mode="outlined"
          value={formData.student.languages.other.name}
          onChangeText={v => update(['student', 'languages', 'other', 'name'], v)}
        />

        <Divider style={styles.divider} />

        <Text style={styles.subtitle}>Sibling Information</Text>

        <Checkbox.Item
          label="Has sibling at MIS"
          status={formData.student.siblingAtMIS.has ? 'checked' : 'unchecked'}
          onPress={() => update(['student', 'siblingAtMIS', 'has'], !formData.student.siblingAtMIS.has)}
          color={PRIMARY_COLOR}
        />

        {formData.student.siblingAtMIS.has && (
          <>
            <TextInput
              label="Sibling Name"
              style={styles.input}
              mode="outlined"
              value={formData.student.siblingAtMIS.name}
              onChangeText={v => update(['student', 'siblingAtMIS', 'name'], v)}
            />
            <TextInput
              label="Sibling Year/Grade"
              style={styles.input}
              mode="outlined"
              value={formData.student.siblingAtMIS.year}
              onChangeText={v => update(['student', 'siblingAtMIS', 'year'], v)}
            />
          </>
        )}
      </View>
    </>
  );

  /* ================= STEP 2 ================= */
  const renderParentStep = () => (
    <>
      <Text style={styles.sectionTitle}>Parent / Guardian Information</Text>

      <View style={styles.card}>
        <Text style={styles.subtitle}>Father's Information</Text>

        <TextInput
          label="Father's Name *"
          style={styles.input}
          mode="outlined"
          value={formData.parents.father.name}
          onChangeText={v => update(['parents', 'father', 'name'], v)}
        />

        <TextInput
          label="Father's Nationality"
          style={styles.input}
          mode="outlined"
          value={formData.parents.father.nationality}
          onChangeText={v => update(['parents', 'father', 'nationality'], v)}
        />

        <TextInput
          label="Father's Phone *"
          style={styles.input}
          mode="outlined"
          keyboardType="phone-pad"
          value={formData.parents.father.phone}
          onChangeText={v => update(['parents', 'father', 'phone'], v)}
        />

        <TextInput
          label="Father's Email *"
          style={styles.input}
          mode="outlined"
          keyboardType="email-address"
          value={formData.parents.father.email}
          onChangeText={v => update(['parents', 'father', 'email'], v)}
        />

        <TextInput
          label="Father's Passport/NRC"
          style={styles.input}
          mode="outlined"
          value={formData.parents.father.passport}
          onChangeText={v => update(['parents', 'father', 'passport'], v)}
        />

        <TextInput
          label="Father's Company"
          style={styles.input}
          mode="outlined"
          value={formData.parents.father.company}
          onChangeText={v => update(['parents', 'father', 'company'], v)}
        />

        <TextInput
          label="Father's Position"
          style={styles.input}
          mode="outlined"
          value={formData.parents.father.position}
          onChangeText={v => update(['parents', 'father', 'position'], v)}
        />

        <TextInput
          label="Father's Address"
          style={styles.input}
          mode="outlined"
          multiline
          numberOfLines={2}
          value={formData.parents.father.address}
          onChangeText={v => update(['parents', 'father', 'address'], v)}
        />

        <Divider style={styles.divider} />

        <Text style={styles.subtitle}>Mother's Information</Text>

        <TextInput
          label="Mother's Name *"
          style={styles.input}
          mode="outlined"
          value={formData.parents.mother.name}
          onChangeText={v => update(['parents', 'mother', 'name'], v)}
        />

        <TextInput
          label="Mother's Nationality"
          style={styles.input}
          mode="outlined"
          value={formData.parents.mother.nationality}
          onChangeText={v => update(['parents', 'mother', 'nationality'], v)}
        />

        <TextInput
          label="Mother's Phone *"
          style={styles.input}
          mode="outlined"
          keyboardType="phone-pad"
          value={formData.parents.mother.phone}
          onChangeText={v => update(['parents', 'mother', 'phone'], v)}
        />

        <TextInput
          label="Mother's Email *"
          style={styles.input}
          mode="outlined"
          keyboardType="email-address"
          value={formData.parents.mother.email}
          onChangeText={v => update(['parents', 'mother', 'email'], v)}
        />

        <TextInput
          label="Mother's Passport/NRC"
          style={styles.input}
          mode="outlined"
          value={formData.parents.mother.passport}
          onChangeText={v => update(['parents', 'mother', 'passport'], v)}
        />

        <TextInput
          label="Mother's Company"
          style={styles.input}
          mode="outlined"
          value={formData.parents.mother.company}
          onChangeText={v => update(['parents', 'mother', 'company'], v)}
        />

        <TextInput
          label="Mother's Position"
          style={styles.input}
          mode="outlined"
          value={formData.parents.mother.position}
          onChangeText={v => update(['parents', 'mother', 'position'], v)}
        />

        <TextInput
          label="Mother's Address"
          style={styles.input}
          mode="outlined"
          multiline
          numberOfLines={2}
          value={formData.parents.mother.address}
          onChangeText={v => update(['parents', 'mother', 'address'], v)}
        />

        <Divider style={styles.divider} />

        <Text style={styles.label}>Children are living with *</Text>
        <RadioButton.Group
          onValueChange={v => update(['parents', 'livingWith'], v)}
          value={formData.parents.livingWith}
        >
          <View style={styles.radioGroup}>
            <View style={styles.radioItem}>
              <RadioButton value="Both Parents" color={PRIMARY_COLOR} />
              <Text>Both Parents</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton value="Father" color={PRIMARY_COLOR} />
              <Text>Father Only</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton value="Mother" color={PRIMARY_COLOR} />
              <Text>Mother Only</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton value="Guardian" color={PRIMARY_COLOR} />
              <Text>Guardian</Text>
            </View>
          </View>
        </RadioButton.Group>

        {formData.parents.livingWith === 'Guardian' && (
          <>
            <Divider style={styles.divider} />
            <Text style={styles.subtitle}>Guardian Information</Text>

            <TextInput
              label="Guardian Name *"
              style={styles.input}
              mode="outlined"
              value={formData.parents.guardian.name}
              onChangeText={v => update(['parents', 'guardian', 'name'], v)}
            />

            <TextInput
              label="Relation to Student *"
              style={styles.input}
              mode="outlined"
              value={formData.parents.guardian.relation}
              onChangeText={v => update(['parents', 'guardian', 'relation'], v)}
            />

            <TextInput
              label="Guardian Nationality"
              style={styles.input}
              mode="outlined"
              value={formData.parents.guardian.nationality}
              onChangeText={v => update(['parents', 'guardian', 'nationality'], v)}
            />

            <TextInput
              label="Guardian Phone *"
              style={styles.input}
              mode="outlined"
              keyboardType="phone-pad"
              value={formData.parents.guardian.phone}
              onChangeText={v => update(['parents', 'guardian', 'phone'], v)}
            />

            <TextInput
              label="Guardian Email"
              style={styles.input}
              mode="outlined"
              keyboardType="email-address"
              value={formData.parents.guardian.email}
              onChangeText={v => update(['parents', 'guardian', 'email'], v)}
            />

            <TextInput
              label="Guardian Business"
              style={styles.input}
              mode="outlined"
              value={formData.parents.guardian.business}
              onChangeText={v => update(['parents', 'guardian', 'business'], v)}
            />

            <TextInput
              label="Guardian Address"
              style={styles.input}
              mode="outlined"
              multiline
              numberOfLines={2}
              value={formData.parents.guardian.address}
              onChangeText={v => update(['parents', 'guardian', 'address'], v)}
            />
          </>
        )}

        <Divider style={styles.divider} />

        <Text style={styles.subtitle}>Authorized Person for Pickup</Text>

        <TextInput
          label="Authorized Person Name *"
          style={styles.input}
          mode="outlined"
          value={formData.parents.authorizedPerson.name}
          onChangeText={v => update(['parents', 'authorizedPerson', 'name'], v)}
        />

        <Text style={styles.label}>Authorized Person Gender</Text>
        <RadioButton.Group
          onValueChange={v => update(['parents', 'authorizedPerson', 'gender'], v)}
          value={formData.parents.authorizedPerson.gender}
        >
          <View style={styles.radioGroup}>
            <View style={styles.radioItem}>
              <RadioButton value="Male" color={PRIMARY_COLOR} />
              <Text>Male</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton value="Female" color={PRIMARY_COLOR} />
              <Text>Female</Text>
            </View>
          </View>
        </RadioButton.Group>

        <TextInput
          label="Authorized Person Job"
          style={styles.input}
          mode="outlined"
          value={formData.parents.authorizedPerson.job}
          onChangeText={v => update(['parents', 'authorizedPerson', 'job'], v)}
        />

        <TextInput
          label="Authorized Person Phone *"
          style={styles.input}
          mode="outlined"
          keyboardType="phone-pad"
          value={formData.parents.authorizedPerson.phone}
          onChangeText={v => update(['parents', 'authorizedPerson', 'phone'], v)}
        />

        <Divider style={styles.divider} />

        <Text style={styles.subtitle}>How did you hear about us?</Text>

        <View style={styles.checkboxGroup}>
          <Checkbox.Item
            label="Word of Mouth"
            status={formData.parents.heardAbout.wordOfMouth ? 'checked' : 'unchecked'}
            onPress={() => update(['parents', 'heardAbout', 'wordOfMouth'], !formData.parents.heardAbout.wordOfMouth)}
            color={PRIMARY_COLOR}
          />
          <Checkbox.Item
            label="Website"
            status={formData.parents.heardAbout.website ? 'checked' : 'unchecked'}
            onPress={() => update(['parents', 'heardAbout', 'website'], !formData.parents.heardAbout.website)}
            color={PRIMARY_COLOR}
          />
          <Checkbox.Item
            label="Facebook"
            status={formData.parents.heardAbout.facebook ? 'checked' : 'unchecked'}
            onPress={() => update(['parents', 'heardAbout', 'facebook'], !formData.parents.heardAbout.facebook)}
            color={PRIMARY_COLOR}
          />
          <Checkbox.Item
            label="Other"
            status={formData.parents.heardAbout.other ? 'checked' : 'unchecked'}
            onPress={() => update(['parents', 'heardAbout', 'other'], !formData.parents.heardAbout.other)}
            color={PRIMARY_COLOR}
          />
        </View>

        {formData.parents.heardAbout.other && (
          <TextInput
            label="Other (please specify)"
            style={styles.input}
            mode="outlined"
            value={formData.parents.heardAbout.otherText}
            onChangeText={v => update(['parents', 'heardAbout', 'otherText'], v)}
          />
        )}
      </View>
    </>
  );

  /* ================= STEP 3 ================= */
  const renderMedicalStep = () => (
    <>
      <Text style={styles.sectionTitle}>Medical Information</Text>

      <View style={styles.card}>
        <TextInput
          label="Medical Conditions (if any)"
          style={styles.input}
          mode="outlined"
          multiline
          numberOfLines={3}
          value={formData.medical.conditions}
          onChangeText={v => update(['medical', 'conditions'], v)}
        />

        <Text style={styles.subtitle}>Special Conditions</Text>

        <View style={styles.checkboxGroup}>
          <Checkbox.Item
            label="Has other medical conditions"
            status={formData.medical.otherCondition.has ? 'checked' : 'unchecked'}
            onPress={() => update(['medical', 'otherCondition', 'has'], !formData.medical.otherCondition.has)}
            color={PRIMARY_COLOR}
          />
        </View>

        {formData.medical.otherCondition.has && (
          <TextInput
            label="Other Condition Details"
            style={styles.input}
            mode="outlined"
            multiline
            numberOfLines={2}
            value={formData.medical.otherCondition.details}
            onChangeText={v => update(['medical', 'otherCondition', 'details'], v)}
          />
        )}

        <View style={styles.checkboxGroup}>
          <Checkbox.Item
            label="Has learning difficulties"
            status={formData.medical.learningDifficulty.has ? 'checked' : 'unchecked'}
            onPress={() => update(['medical', 'learningDifficulty', 'has'], !formData.medical.learningDifficulty.has)}
            color={PRIMARY_COLOR}
          />
        </View>

        {formData.medical.learningDifficulty.has && (
          <TextInput
            label="Learning Difficulty Details"
            style={styles.input}
            mode="outlined"
            multiline
            numberOfLines={2}
            value={formData.medical.learningDifficulty.details}
            onChangeText={v => update(['medical', 'learningDifficulty', 'details'], v)}
          />
        )}

        <Text style={styles.label}>Allergies? *</Text>
        <RadioButton.Group
          onValueChange={v => update(['medical', 'allergies', 'has'], v === 'yes')}
          value={formData.medical.allergies.has ? 'yes' : 'no'}
        >
          <View style={styles.radioGroup}>
            <View style={styles.radioItem}>
              <RadioButton value="yes" color={PRIMARY_COLOR} />
              <Text>Yes</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton value="no" color={PRIMARY_COLOR} />
              <Text>No</Text>
            </View>
          </View>
        </RadioButton.Group>

        {formData.medical.allergies.has && (
          <TextInput
            label="Allergy Details *"
            style={styles.input}
            mode="outlined"
            multiline
            numberOfLines={2}
            value={formData.medical.allergies.details}
            onChangeText={v => update(['medical', 'allergies', 'details'], v)}
          />
        )}

        <View style={styles.checkboxGroup}>
          <Checkbox.Item
            label="Requires regular medication"
            status={formData.medical.medication.has ? 'checked' : 'unchecked'}
            onPress={() => update(['medical', 'medication', 'has'], !formData.medical.medication.has)}
            color={PRIMARY_COLOR}
          />
        </View>

        {formData.medical.medication.has && (
          <TextInput
            label="Medication Details"
            style={styles.input}
            mode="outlined"
            multiline
            numberOfLines={2}
            value={formData.medical.medication.details}
            onChangeText={v => update(['medical', 'medication', 'details'], v)}
          />
        )}

        <View style={styles.checkboxGroup}>
          <Checkbox.Item
            label="Has contagious diseases"
            status={formData.medical.contagious.has ? 'checked' : 'unchecked'}
            onPress={() => update(['medical', 'contagious', 'has'], !formData.medical.contagious.has)}
            color={PRIMARY_COLOR}
          />
        </View>

        {formData.medical.contagious.has && (
          <TextInput
            label="Contagious Disease Details"
            style={styles.input}
            mode="outlined"
            multiline
            numberOfLines={2}
            value={formData.medical.contagious.details}
            onChangeText={v => update(['medical', 'contagious', 'details'], v)}
          />
        )}

        <View style={styles.checkboxGroup}>
          <Checkbox.Item
            label="Uses glasses/hearing aid"
            status={formData.medical.glassesHearingAid.has ? 'checked' : 'unchecked'}
            onPress={() => update(['medical', 'glassesHearingAid', 'has'], !formData.medical.glassesHearingAid.has)}
            color={PRIMARY_COLOR}
          />
        </View>

        {formData.medical.glassesHearingAid.has && (
          <TextInput
            label="Glasses/Hearing Aid Details"
            style={styles.input}
            mode="outlined"
            multiline
            numberOfLines={2}
            value={formData.medical.glassesHearingAid.details}
            onChangeText={v => update(['medical', 'glassesHearingAid', 'details'], v)}
          />
        )}

        <TextInput
          label="Last Eye Test Date (DD/MM/YYYY)"
          style={styles.input}
          mode="outlined"
          value={formData.medical.lastEyeTest}
          onChangeText={v => update(['medical', 'lastEyeTest'], v)}
        />

        <Divider style={styles.divider} />

        <View style={styles.checkboxGroup}>
          <Checkbox.Item
            label="I consent to emergency medical treatment *"
            status={formData.medical.emergencyConsent ? 'checked' : 'unchecked'}
            onPress={() => update(['medical', 'emergencyConsent'], !formData.medical.emergencyConsent)}
            color={PRIMARY_COLOR}
          />
        </View>

        <TextInput
          label="Parent Signature"
          style={styles.input}
          mode="outlined"
          value={formData.medical.parentSignature}
          onChangeText={v => update(['medical', 'parentSignature'], v)}
          placeholder="Type full name as signature"
        />

        <TextInput
          label="Date (DD/MM/YYYY)"
          style={styles.input}
          mode="outlined"
          value={formData.medical.date}
          onChangeText={v => update(['medical', 'date'], v)}
        />
      </View>
    </>
  );

  /* ================= STEP 4 ================= */
  const renderReviewStep = () => (
    <>
      <Text style={styles.sectionTitle}>Review & Submit</Text>
      <Text style={styles.reviewNote}>
        Please review all entered information before submitting.
      </Text>

      <View style={styles.card}>
        <Text style={styles.subtitle}>Student Information Summary</Text>
        <Text style={styles.summaryText}>Name: {formData.student.firstName} {formData.student.lastName}</Text>
        <Text style={styles.summaryText}>Gender: {formData.student.gender}</Text>
        <Text style={styles.summaryText}>Date of Birth: {formData.student.dob}</Text>
        <Text style={styles.summaryText}>Nationality: {formData.student.nationality}</Text>
        <Text style={styles.summaryText}>Grade Applied For: {formData.student.yearAppliedFor}</Text>

        <Divider style={styles.divider} />

        <Text style={styles.subtitle}>Parent Information Summary</Text>
        <Text style={styles.summaryText}>Father: {formData.parents.father.name}</Text>
        <Text style={styles.summaryText}>Mother: {formData.parents.mother.name}</Text>
        <Text style={styles.summaryText}>Living With: {formData.parents.livingWith}</Text>

        <Divider style={styles.divider} />

        <Text style={styles.subtitle}>Medical Information Summary</Text>
        <Text style={styles.summaryText}>Allergies: {formData.medical.allergies.has ? 'Yes' : 'No'}</Text>
        <Text style={styles.summaryText}>Emergency Consent: {formData.medical.emergencyConsent ? 'Given' : 'Not Given'}</Text>

        <Button
          mode="contained"
          onPress={() => {
            console.log('FINAL ADMISSION FORM DATA:', formData);
            Alert.alert(
              'Success',
              'Admission form submitted successfully!',
              [{ text: 'OK', onPress: () => console.log('OK Pressed') }]
            );
          }}
          style={styles.submitButton}
          contentStyle={styles.buttonContent}
        >
          Submit Admission Form
        </Button>
      </View>
    </>
  );

  const handleNext = () => {
    // Basic validation before proceeding
    if (step === 1) {
      if (!formData.student.firstName || !formData.student.lastName || !formData.student.gender) {
        Alert.alert('Missing Information', 'Please fill all required fields marked with *');
        return;
      }
    } else if (step === 2) {
      if (!formData.parents.father.name || !formData.parents.mother.name || !formData.parents.livingWith) {
        Alert.alert('Missing Information', 'Please fill all required parent information fields');
        return;
      }
    } else if (step === 3) {
      if (!formData.medical.emergencyConsent) {
        Alert.alert('Consent Required', 'Please consent to emergency medical treatment');
        return;
      }
    }
    setStep(step + 1);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Admission Form</Text>
        <View style={styles.stepIndicator}>
          <View style={[styles.stepDot, step >= 1 && styles.activeStepDot]} />
          <View style={[styles.stepDot, step >= 2 && styles.activeStepDot]} />
          <View style={[styles.stepDot, step >= 3 && styles.activeStepDot]} />
          <View style={[styles.stepDot, step >= 4 && styles.activeStepDot]} />
        </View>
        <Text style={styles.stepText}>Step {step} of 4</Text>
      </View>

      {step === 1 && renderStudentStep()}
      {step === 2 && renderParentStep()}
      {step === 3 && renderMedicalStep()}
      {step === 4 && renderReviewStep()}

      <View style={styles.nav}>
        {step > 1 && (
          <Button
            mode="outlined"
            onPress={() => setStep(step - 1)}
            style={styles.backButton}
            labelStyle={styles.buttonLabel}
          >
            Back
          </Button>
        )}
        {step < 4 && (
          <Button
            mode="contained"
            onPress={handleNext}
            style={[
              styles.nextButton,
              { marginLeft: step > 1 ? 12 : 0 }
            ]}
            contentStyle={styles.buttonContent}
            labelStyle={styles.buttonLabel}
          >
            Continue
          </Button>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND_COLOR,
  },
  header: {
    backgroundColor: CARD_BACKGROUND,
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: PRIMARY_COLOR,
    marginBottom: 8,
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 8,
  },
  stepDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#cbd5e1',
  },
  activeStepDot: {
    backgroundColor: PRIMARY_COLOR,
  },
  stepText: {
    color: SECONDARY_COLOR,
    fontWeight: '600',
    fontSize: 14,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    margin: 16,
    color: '#1e293b',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: PRIMARY_COLOR,
    marginBottom: 12,
    marginTop: 8,
  },
  card: {
    backgroundColor: CARD_BACKGROUND,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  input: {
    marginBottom: 16,
  },
  label: {
    fontWeight: '600',
    marginBottom: 8,
    color: '#334155',
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  radioGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 16,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkboxGroup: {
    marginBottom: 16,
  },
  divider: {
    marginVertical: 20,
    backgroundColor: '#e2e8f0',
  },
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: 16,
    paddingBottom: 24,
  },
  backButton: {
    borderColor: PRIMARY_COLOR,
    borderWidth: 1,
  },
  nextButton: {
    backgroundColor: PRIMARY_COLOR,
    flex: 1
  },
  submitButton: {
    backgroundColor: SECONDARY_COLOR,
    marginTop: 20,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  buttonLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
  reviewNote: {
    color: '#64748b',
    marginHorizontal: 16,
    marginBottom: 16,
    fontSize: 14,
    lineHeight: 20,
  },
  summaryText: {
    color: '#475569',
    marginBottom: 8,
    fontSize: 14,
    lineHeight: 20,
  },
});