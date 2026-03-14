import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text, Card, Button } from 'react-native-paper';

const PRIMARY_COLOR = '#bfcc25';
const ERROR_COLOR = '#d9534f';

const ParentAdmissionFailure = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.statusText}>Admission Not Completed</Text>
        <Text style={styles.title}>Action Required</Text>
      </View>

      {/* Failure Card */}
      <Card mode="outlined" style={styles.failureCard}>
        <Card.Content>
          <Text style={styles.cardTitle}>Reason</Text>

          <Text style={styles.reasonText}>
            Your admission process could not be completed at this time due to one
            or more of the following reasons:
          </Text>

          <Text style={styles.bulletText}>• Missing or invalid documents</Text>
          <Text style={styles.bulletText}>• Admission quota reached</Text>
          <Text style={styles.bulletText}>• Information mismatch</Text>
        </Card.Content>
      </Card>

      {/* Next Steps */}
      <Card mode="outlined" style={styles.infoCard}>
        <Card.Content>
          <Text style={styles.cardTitle}>What you should do</Text>

          <Text style={styles.infoText}>
            • Please contact the school admission counter.
          </Text>
          <Text style={styles.infoText}>
            • Bring all required documents for verification.
          </Text>
          <Text style={styles.infoText}>
            • You may re-submit your application if instructed.
          </Text>
        </Card.Content>
      </Card>

      {/* CTA */}
      <Button
        mode="contained"
        style={styles.retryButton}
        contentStyle={styles.retryButtonContent}
        labelStyle={styles.retryButtonLabel}
      >
        Contact School Admin
      </Button>

      {/* Footer Note */}
      <Text style={styles.footerText}>
        Your submitted information has been saved and will not be lost.
      </Text>
    </View>
  );
};

export default ParentAdmissionFailure;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 24,
    paddingTop: 80,
  },

  header: {
    marginBottom: 30,
  },

  statusText: {
    fontSize: 14,
    fontWeight: '600',
    color: ERROR_COLOR,
    marginBottom: 6,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000000',
  },

  failureCard: {
    borderRadius: 12,
    borderColor: ERROR_COLOR,
    backgroundColor: '#ffffff',
    marginBottom: 24,
  },

  infoCard: {
    borderRadius: 10,
    borderColor: '#e6e6e6',
    backgroundColor: '#ffffff',
    marginBottom: 30,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 12,
  },

  reasonText: {
    fontSize: 14,
    color: '#444444',
    marginBottom: 10,
  },

  bulletText: {
    fontSize: 14,
    color: '#444444',
    marginBottom: 6,
  },

  infoText: {
    fontSize: 14,
    color: '#444444',
    marginBottom: 6,
  },

  retryButton: {
    borderRadius: 10,
    backgroundColor: PRIMARY_COLOR,
  },

  retryButtonContent: {
    height: 52,
  },

  retryButtonLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000000',
  },

  footerText: {
    fontSize: 12,
    color: '#777777',
    textAlign: 'center',
    marginTop: 14,
    paddingHorizontal: 10,
  },
});
