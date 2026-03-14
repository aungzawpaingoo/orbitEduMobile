import React from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { Text, Button, Card, Divider } from 'react-native-paper';

const PRIMARY_COLOR = '#bfcc25';

const ParentReviewandSubmit = () => {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.stepText}>Step 3 of 3</Text>
        <Text style={styles.title}>Review & Submit</Text>
        <Text style={styles.subtitle}>
          Please review the details below before submitting
        </Text>
      </View>

      {/* Parent Info */}
      <Card mode="outlined" style={styles.card}>
        <Card.Content>
          <Text style={styles.cardTitle}>Parent / Guardian</Text>
          <Text style={styles.infoText}>Name: Aung Zaw</Text>
          <Text style={styles.infoText}>Phone: 09xxxxxxxx</Text>
          <Text style={styles.infoText}>Address: Yangon</Text>
        </Card.Content>
      </Card>

      {/* Student Info */}
      <Card mode="outlined" style={styles.card}>
        <Card.Content>
          <Text style={styles.cardTitle}>Students</Text>

          <View style={styles.studentBlock}>
            <Text style={styles.studentName}>Student 1</Text>
            <Text style={styles.infoText}>Name: Mg Mg</Text>
            <Text style={styles.infoText}>Grade: 5</Text>
            <Text style={styles.infoText}>Fee: 120,000 MMK</Text>
          </View>

          <Divider style={styles.divider} />

          <View style={styles.studentBlock}>
            <Text style={styles.studentName}>Student 2</Text>
            <Text style={styles.infoText}>Name: Ma Ma</Text>
            <Text style={styles.infoText}>Grade: 8</Text>
            <Text style={styles.infoText}>Fee: 180,000 MMK</Text>
          </View>
        </Card.Content>
      </Card>

      {/* Fee Summary */}
      <Card mode="outlined" style={styles.card}>
        <Card.Content>
          <Text style={styles.cardTitle}>Fee Summary</Text>

          <View style={styles.feeRow}>
            <Text style={styles.infoText}>Total Students</Text>
            <Text style={styles.infoText}>2</Text>
          </View>

          <View style={styles.feeRow}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalAmount}>300,000 MMK</Text>
          </View>
        </Card.Content>
      </Card>

      {/* Submit Button */}
      <Button
        mode="contained"
        style={styles.submitButton}
        contentStyle={styles.submitButtonContent}
        labelStyle={styles.submitButtonLabel}
        onPress={() => {
          // submit admission → generate queue
        }}
      >
        Submit Admission
      </Button>

      {/* Helper Text */}
      <Text style={styles.helperText}>
        After submission, please proceed to the school counter when your queue number is called.
      </Text>
    </ScrollView>
  );
};

export default ParentReviewandSubmit;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },

  content: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },

  header: {
    marginTop: 40,
    marginBottom: 32,
  },

  stepText: {
    fontSize: 13,
    color: PRIMARY_COLOR,
    fontWeight: '600',
    marginBottom: 6,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: '#777777',
  },

  card: {
    borderRadius: 10,
    borderColor: '#e6e6e6',
    backgroundColor: '#ffffff',
    marginBottom: 20,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 12,
  },

  infoText: {
    fontSize: 14,
    color: '#444444',
    marginBottom: 4,
  },

  studentBlock: {
    marginBottom: 12,
  },

  studentName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 6,
  },

  divider: {
    marginVertical: 12,
  },

  feeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  totalLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000000',
  },

  totalAmount: {
    fontSize: 15,
    fontWeight: '700',
    color: PRIMARY_COLOR,
  },

  submitButton: {
    borderRadius: 10,
    backgroundColor: PRIMARY_COLOR,
    marginTop: 20,
  },

  submitButtonContent: {
    height: 52,
  },

  submitButtonLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000000',
  },

  helperText: {
    fontSize: 12,
    color: '#777777',
    textAlign: 'center',
    marginTop: 12,
  },
});
