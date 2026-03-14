import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text, Card, Button } from 'react-native-paper';

const PRIMARY_COLOR = '#bfcc25';

const ParentMyTurn = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.highlightText}>Now Serving</Text>
        <Text style={styles.title}>It’s Your Turn</Text>
        <Text style={styles.subtitle}>
          Please proceed to the admission counter immediately.
        </Text>
      </View>

      {/* Action Card */}
      <Card mode="outlined" style={styles.actionCard}>
        <Card.Content>
          <Text style={styles.actionTitle}>Proceed to Counter</Text>

          <Text style={styles.actionText}>
            Your admission is now being processed.
          </Text>

          <View style={styles.queueRef}>
            <Text style={styles.queueRefLabel}>Queue Reference</Text>
            <Text style={styles.queueRefNumber}>A-017</Text>
          </View>
        </Card.Content>
      </Card>

      {/* Instructions */}
      <Card mode="outlined" style={styles.infoCard}>
        <Card.Content>
          <Text style={styles.cardTitle}>What to bring</Text>

          <Text style={styles.infoText}>
            • Required documents for verification
          </Text>
          <Text style={styles.infoText}>
            • Fee payment for each student
          </Text>
          <Text style={styles.infoText}>
            • This phone for confirmation if needed
          </Text>
        </Card.Content>
      </Card>

      {/* Disabled CTA */}
      <Button
        mode="contained"
        disabled
        style={styles.processingButton}
        contentStyle={styles.processingButtonContent}
        labelStyle={styles.processingButtonLabel}
      >
        Being Processed by Admin
      </Button>

      <Text style={styles.footerText}>
        Please remain at the counter until the process is completed.
      </Text>
    </View>
  );
};

export default ParentMyTurn;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 24,
    paddingTop: 60,
  },

  header: {
    marginBottom: 30,
  },

  highlightText: {
    fontSize: 14,
    fontWeight: '600',
    color: PRIMARY_COLOR,
    marginBottom: 6,
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: '#444444',
  },

  actionCard: {
    borderRadius: 12,
    borderColor: PRIMARY_COLOR,
    backgroundColor: '#ffffff',
    marginBottom: 24,
  },

  actionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 8,
  },

  actionText: {
    fontSize: 14,
    color: '#444444',
    marginBottom: 16,
  },

  queueRef: {
    marginTop: 8,
  },

  queueRefLabel: {
    fontSize: 12,
    color: '#777777',
  },

  queueRefNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000000',
    marginTop: 2,
  },

  infoCard: {
    borderRadius: 10,
    borderColor: '#e6e6e6',
    backgroundColor: '#ffffff',
    marginBottom: 24,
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
    marginBottom: 6,
  },

  processingButton: {
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
  },

  processingButtonContent: {
    height: 52,
  },

  processingButtonLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#999999',
  },

  footerText: {
    fontSize: 12,
    color: '#777777',
    textAlign: 'center',
    marginTop: 16,
    paddingHorizontal: 10,
  },
});
