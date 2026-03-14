import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Text, List } from 'react-native-paper';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Ionicons } from '@expo/vector-icons';

const dummyData = {
  employeeName: 'John Doe',
  employeeID: 'EMP-1024',
  position: 'Senior Mathematics Teacher',
  department: 'Mathematics Department',
  contractType: 'Full-Time',
  startDate: '01 January 2021',
  endDate: '31 December 2025',
  renewedDate: '01 January 2024',
  salaryDetails: [
    { label: 'Basic Salary', value: '$2,500' },
    { label: 'Housing Allowance', value: '$500' },
    { label: 'Transport Allowance', value: '$200' },
    { label: 'Performance Bonus', value: '$150' },
    { label: 'Tax Deduction', value: '-$250' },
    { label: 'Net Salary', value: '$3,100' },
  ],
  notes:
    'This employment contract is valid for the period stated above. Salary is paid monthly on the last working day. Any deductions or bonuses are reflected in the monthly payslip. Employees are entitled to benefits according to school policy.',
};

const SalaryAccount = () => {
  const [expandedSection, setExpandedSection] = useState('');

  const handleAccordion = (section) => {
    setExpandedSection(expandedSection === section ? '' : section);
  };

  const renderAccordionTitle = (iconName, title) => (
    <View style={styles.accordionHeader}>
      <Ionicons name={iconName} size={22} color="#bfcc25" style={styles.icon} />
      <Text style={styles.accordionTitle}>{title}</Text>
    </View>
  );

  const totalSalary = dummyData.salaryDetails.find((s) => s.label === 'Net Salary')?.value || '$0';

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <List.Section>
        <List.Accordion
          title=""
          expanded={expandedSection === 'info'}
          onPress={() => handleAccordion('info')}
          style={styles.accordion}
          rippleColor="#f5f5f5"
          left={() => renderAccordionTitle('person-outline', 'Employee Info')}
        >
          <View style={styles.content}>
            <View style={styles.item}><Text style={styles.label}>Name</Text><Text style={styles.value}>{dummyData.employeeName}</Text></View>
            <View style={styles.item}><Text style={styles.label}>Employee ID</Text><Text style={styles.value}>{dummyData.employeeID}</Text></View>
            <View style={styles.item}><Text style={styles.label}>Position</Text><Text style={styles.value}>{dummyData.position}</Text></View>
            <View style={styles.item}><Text style={styles.label}>Department</Text><Text style={styles.value}>{dummyData.department}</Text></View>
            <View style={styles.item}><Text style={styles.label}>Contract Type</Text><Text style={styles.value}>{dummyData.contractType}</Text></View>
            <View style={styles.item}><Text style={styles.label}>Start Date</Text><Text style={styles.value}>{dummyData.startDate}</Text></View>
            <View style={styles.item}><Text style={styles.label}>End Date</Text><Text style={styles.value}>{dummyData.endDate}</Text></View>
          </View>
        </List.Accordion>

        <List.Accordion
          title=""
          expanded={expandedSection === 'salary'}
          onPress={() => handleAccordion('salary')}
          style={styles.accordion}
          rippleColor="#f5f5f5"
          left={() => renderAccordionTitle('cash-outline', 'Salary Details')}
        >
          <View style={styles.content}>
            {dummyData.salaryDetails.map((item, index) => (
              <View key={index} style={styles.row}>
                <Text style={styles.label}>{item.label}</Text>
                <Text style={[styles.value, styles.amount]}>{item.value}</Text>
              </View>
            ))}
          </View>
        </List.Accordion>

        <List.Accordion
          title=""
          expanded={expandedSection === 'notes'}
          onPress={() => handleAccordion('notes')}
          style={styles.accordion}
          rippleColor="#f5f5f5"
          left={() => renderAccordionTitle('document-text-outline', 'Notes')}
        >
          <View style={styles.content}>
            <Text style={styles.notes}>{dummyData.notes}</Text>
          </View>
        </List.Accordion>
      </List.Section>

      <View style={styles.dividerLine} />

      <TouchableOpacity style={styles.downloadContainer}>
        <Ionicons name="download-outline" size={24} color="#bfcc25" />
        <Text style={styles.downloadText}>Employee_Contract_File.pdf</Text>
      </TouchableOpacity>

      <View style={styles.infoBox}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Current Position</Text>
          <Text style={styles.infoValue}>{dummyData.position}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Current Total Salary</Text>
          <Text style={styles.infoValue}>{totalSalary}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Contract Renewed Date</Text>
          <Text style={styles.infoValue}>{dummyData.renewedDate}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Contract Expired Date</Text>
          <Text style={styles.infoValue}>{dummyData.endDate}</Text>
        </View>
      </View>

      <View style={styles.signatureContainer}>
        <View style={styles.signBox}>
          <Image
            source={{ uri: 'https://static.vecteezy.com/system/resources/thumbnails/023/264/092/small_2x/fake-hand-drawn-autographs-set-handwritten-signature-scribble-for-business-certificate-or-letter-isolated-illustration-vector.jpg' }}
            style={styles.signature}
          />
          <Text style={styles.signLabel}>Employer Sign</Text>
        </View>
        <View style={styles.signBox}>
          <Image
            source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTru7ymkUv2WiA57f5FAnD4rejMaodWSjZC3Q&s' }}
            style={styles.signature}
          />
          <Text style={styles.signLabel}>Employee Sign</Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default SalaryAccount;

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('1%'),
    backgroundColor: '#fff',
  },
  accordion: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    fontSize: hp('2%'),
    borderColor: '#eee',
  },
  accordionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp('1%'),
    paddingHorizontal: wp('2%'),
  },
  accordionTitle: {
    fontSize: hp('2%'),
    fontWeight: '500',
    color: '#000',
    marginLeft: wp('2%'),
  },
  icon: {
    marginRight: wp('2%'),
  },
  content: {
    paddingHorizontal: wp('2%'),
    paddingBottom: hp('1.5%'),
    backgroundColor: '#fff',
  },
  item: {
    marginBottom: hp('1%'),
  },
  label: {
    fontSize: wp('3.5%'),
    color: '#333',
  },
  value: {
    fontSize: wp('4%'),
    color: '#000',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp('1%'),
  },
  amount: {
    color: '#bfcc25',
    fontWeight: '500',
  },
  notes: {
    fontSize: wp('3.5%'),
    color: '#444',
    lineHeight: hp('2.5%'),
    marginTop: hp('1%'),
  },
  dividerLine: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: hp('2%'),
  },
  downloadContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fafafa',
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: wp('1%'),
    paddingVertical: hp('1.5%'),
    marginBottom: hp('2%'),
  },
  downloadText: {
    fontSize: wp('3.8%'),
    color: '#000',
    fontWeight: '700',
    marginLeft: wp('2%'),
  },
  infoBox: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'white',
    borderRadius: wp('2%'),
    paddingVertical: hp('1.5%'),
    paddingHorizontal: wp('3%'),
    marginBottom: hp('3%'),
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp('0.8%'),
  },
  infoLabel: {
    fontSize: hp('1.7%'),
    fontWeight: 'bold',
    color: 'black',
  },
  infoValue: {
    fontSize: hp('1.7%'),
    color: '#4b4a4aff',
  },
  signatureContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp('3%'),
    marginBottom: hp('2%'),
  },
  signBox: {
    alignItems: 'center',
    width: '48%',
  },
  signature: {
    width: wp('30%'),
    height: hp('8%'),
    resizeMode: 'contain',
    marginBottom: hp('0.5%'),
  },
  signLabel: {
    fontSize: hp('1.8%'),
    fontWeight:'800',
    color: 'black',
  },
});
