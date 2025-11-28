import React, { useRef, useState, useEffect, useContext } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ActivityIndicator,
  ScrollView,
  Image,
  Modal,
  FlatList,
  Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';
import AsyncStorage from '@react-native-async-storage/async-storage';
import mlService from '../services/mlService';
import { ThemeContext } from '../theme';

const { width, height } = Dimensions.get('window');

const STORAGE_KEY = '@mudra_history';

export default function AILiveScreen() {
  const { theme, isDark, fontScale } = useContext(ThemeContext);
  const [permission, requestPermission] = useCameraPermissions();
  const [isRunning, setIsRunning] = useState(false);
  const [activeTab, setActiveTab] = useState('camera'); // 'camera' or 'history'
  const cameraRef = useRef(null);
  const [lastPrediction, setLastPrediction] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const [history, setHistory] = useState([]);
  const [selectedHistoryItem, setSelectedHistoryItem] = useState(null);
  const [imageModalVisible, setImageModalVisible] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Load history on mount
  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading history:', error);
    }
  };

  const saveToHistory = async (prediction, imageUri) => {
    try {
      const newItem = {
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        label: prediction.label,
        score: prediction.score,
        meaning: prediction.meaning || '',
        imageUri,
      };
      const updatedHistory = [newItem, ...history].slice(0, 50); // Keep last 50 items
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
      setHistory(updatedHistory);
    } catch (error) {
      console.error('Error saving history:', error);
    }
  };

  const captureAndPredict = async () => {
    if (!cameraRef.current || isProcessing) return;
    
    setIsProcessing(true);
    try {
      const photo = await cameraRef.current.takePictureAsync({ 
        base64: true, 
        quality: 0.7,
        skipProcessing: false 
      });
      
      setCapturedImage(photo.uri);
      
      // Call predict
      const result = await mlService.predict(photo.base64);
      setLastPrediction(result);
      
      // Save to history
      await saveToHistory(result, photo.uri);
      
      // Speak the result
      Speech.speak(
        `Detected ${result.label} with ${(result.score * 100).toFixed(1)} percent accuracy`,
        { language: 'en' }
      );
    } catch (error) {
      console.error('Error capturing photo:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const deleteHistoryItem = async (id) => {
    try {
      const updatedHistory = history.filter(item => item.id !== id);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
      setHistory(updatedHistory);
      if (selectedHistoryItem?.id === id) {
        setSelectedHistoryItem(null);
        setImageModalVisible(false);
      }
    } catch (error) {
      console.error('Error deleting history item:', error);
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const renderHistoryItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles(theme, fontScale, isDark).historyCard,
        { backgroundColor: theme.colors.card, borderColor: theme.colors.border }
      ]}
      onPress={() => {
        setSelectedHistoryItem(item);
        setImageModalVisible(true);
      }}
    >
      {item.imageUri && (
        <Image source={{ uri: item.imageUri }} style={styles(theme, fontScale, isDark).historyImage} />
      )}
      <View style={styles(theme, fontScale, isDark).historyContent}>
        <Text style={[styles(theme, fontScale, isDark).historyLabel, { color: theme.colors.text }]}>
          {item.label}
        </Text>
        <Text style={[styles(theme, fontScale, isDark).historyScore, { color: theme.colors.gold }]}>
          {(item.score * 100).toFixed(1)}% confidence
        </Text>
        <Text style={[styles(theme, fontScale, isDark).historyDate, { color: theme.colors.textSecondary }]}>
          {formatDate(item.timestamp)}
        </Text>
      </View>
      <TouchableOpacity
        onPress={() => deleteHistoryItem(item.id)}
        style={styles(theme, fontScale, isDark).deleteButton}
      >
        <Ionicons name="trash-outline" size={20} color={theme.colors.error} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  if (!permission) {
    return (
      <SafeAreaView style={[styles(theme, fontScale, isDark).container, { backgroundColor: theme.colors.background }]}>
        <View style={styles(theme, fontScale, isDark).loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.maroon} />
        </View>
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={[styles(theme, fontScale, isDark).container, { backgroundColor: theme.colors.background }]}>
        <View style={styles(theme, fontScale, isDark).permissionContainer}>
          <Ionicons name="camera-outline" size={80} color={theme.colors.maroon} style={{ marginBottom: 20 }} />
          <Text style={[styles(theme, fontScale, isDark).permissionText, { color: theme.colors.text }]}>
            We need your permission to use the camera for mudra detection
          </Text>
          <TouchableOpacity 
            style={[styles(theme, fontScale, isDark).permissionBtn, { backgroundColor: theme.colors.maroon }]}
            onPress={requestPermission}
          >
            <Text style={[styles(theme, fontScale, isDark).permissionBtnText, { color: theme.colors.white }]}>
              Grant Permission
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles(theme, fontScale, isDark).container, { backgroundColor: theme.colors.background }]} edges={['top']}>
      {/* Tab Bar */}
      <View style={[styles(theme, fontScale, isDark).tabBar, { backgroundColor: theme.colors.card, borderBottomColor: theme.colors.border }]}>
        <TouchableOpacity
          style={[
            styles(theme, fontScale, isDark).tab,
            activeTab === 'camera' && { borderBottomColor: theme.colors.maroon }
          ]}
          onPress={() => setActiveTab('camera')}
        >
          <Ionicons 
            name="camera" 
            size={24} 
            color={activeTab === 'camera' ? theme.colors.maroon : theme.colors.textSecondary} 
          />
          <Text style={[
            styles(theme, fontScale, isDark).tabText,
            { color: activeTab === 'camera' ? theme.colors.maroon : theme.colors.textSecondary }
          ]}>
            Camera
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles(theme, fontScale, isDark).tab,
            activeTab === 'history' && { borderBottomColor: theme.colors.maroon }
          ]}
          onPress={() => setActiveTab('history')}
        >
          <Ionicons 
            name="time-outline" 
            size={24} 
            color={activeTab === 'history' ? theme.colors.maroon : theme.colors.textSecondary} 
          />
          <Text style={[
            styles(theme, fontScale, isDark).tabText,
            { color: activeTab === 'history' ? theme.colors.maroon : theme.colors.textSecondary }
          ]}>
            History ({history.length})
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'camera' ? (
        <View style={styles(theme, fontScale, isDark).cameraContainer}>
          <CameraView 
            style={styles(theme, fontScale, isDark).camera} 
            ref={cameraRef} 
            facing="back"
          />
          
          {/* Overlay with guide */}
          <View style={styles(theme, fontScale, isDark).overlay}>
            <View style={styles(theme, fontScale, isDark).guideFrame} />
            <Text style={[styles(theme, fontScale, isDark).guideText, { color: theme.colors.white }]}>
              Position your hand in the frame
            </Text>
          </View>

          {/* Controls */}
          <View style={styles(theme, fontScale, isDark).controls}>
            <TouchableOpacity 
              style={[
                styles(theme, fontScale, isDark).controlBtn,
                { backgroundColor: theme.colors.gold },
                isRunning && { backgroundColor: theme.colors.error }
              ]} 
              onPress={() => {
                setIsRunning(!isRunning);
                if (!isRunning && !isProcessing) {
                  captureAndPredict();
                }
              }}
              disabled={isProcessing}
            >
              <Ionicons 
                name={isRunning ? "stop" : "play"} 
                size={28} 
                color={theme.colors.black} 
              />
              <Text style={[styles(theme, fontScale, isDark).controlBtnText, { color: theme.colors.black }]}>
                {isRunning ? 'Stop' : 'Start'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[
                styles(theme, fontScale, isDark).controlBtn,
                { backgroundColor: theme.colors.maroon },
                isProcessing && { opacity: 0.6 }
              ]} 
              onPress={captureAndPredict}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <ActivityIndicator size="small" color={theme.colors.white} />
              ) : (
                <Ionicons name="camera" size={28} color={theme.colors.white} />
              )}
              <Text style={[styles(theme, fontScale, isDark).controlBtnText, { color: theme.colors.white }]}>
                Capture
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[
                styles(theme, fontScale, isDark).controlBtn,
                { backgroundColor: theme.colors.card, borderWidth: 2, borderColor: theme.colors.border },
                !lastPrediction && { opacity: 0.5 }
              ]} 
              onPress={() => {
                if (lastPrediction?.meaning) {
                  Speech.speak(lastPrediction.meaning, { language: 'en' });
                }
              }}
              disabled={!lastPrediction}
            >
              <Ionicons 
                name="volume-high" 
                size={28} 
                color={lastPrediction ? theme.colors.maroon : theme.colors.textSecondary} 
              />
              <Text style={[
                styles(theme, fontScale, isDark).controlBtnText,
                { color: lastPrediction ? theme.colors.maroon : theme.colors.textSecondary }
              ]}>
                Audio
              </Text>
            </TouchableOpacity>
          </View>

          {/* Prediction Display */}
          <View style={[
            styles(theme, fontScale, isDark).predictionBox,
            { backgroundColor: theme.colors.maroon + 'F0', borderColor: theme.colors.gold }
          ]}>
            {lastPrediction ? (
              <View>
                <Text style={[styles(theme, fontScale, isDark).predictionLabel, { color: theme.colors.white }]}>
                  {lastPrediction.label}
                </Text>
                <Text style={[styles(theme, fontScale, isDark).predictionScore, { color: theme.colors.gold }]}>
                  {(lastPrediction.score * 100).toFixed(1)}% confidence
                </Text>
                {lastPrediction.meaning && (
                  <Text style={[styles(theme, fontScale, isDark).predictionMeaning, { color: theme.colors.white + 'DD' }]}>
                    {lastPrediction.meaning}
                  </Text>
                )}
                {capturedImage && (
                  <TouchableOpacity
                    onPress={() => {
                      setSelectedHistoryItem({
                        imageUri: capturedImage,
                        label: lastPrediction.label,
                        score: lastPrediction.score,
                      });
                      setImageModalVisible(true);
                    }}
                    style={styles(theme, fontScale, isDark).imagePreview}
                  >
                    <Image source={{ uri: capturedImage }} style={styles(theme, fontScale, isDark).previewImage} />
                  </TouchableOpacity>
                )}
              </View>
            ) : (
              <Text style={[styles(theme, fontScale, isDark).predictionPlaceholder, { color: theme.colors.white + 'AA' }]}>
                No prediction yet. Capture an image to detect a mudra.
              </Text>
            )}
          </View>
        </View>
      ) : (
        <View style={styles(theme, fontScale, isDark).historyContainer}>
          {history.length === 0 ? (
            <View style={styles(theme, fontScale, isDark).emptyHistory}>
              <Ionicons name="time-outline" size={80} color={theme.colors.textSecondary} />
              <Text style={[styles(theme, fontScale, isDark).emptyHistoryText, { color: theme.colors.textSecondary }]}>
                No predictions yet
              </Text>
              <Text style={[styles(theme, fontScale, isDark).emptyHistorySubtext, { color: theme.colors.textSecondary }]}>
                Start capturing mudras to see your history here
              </Text>
            </View>
          ) : (
            <FlatList
              data={history}
              renderItem={renderHistoryItem}
              keyExtractor={(item) => item.id}
              contentContainerStyle={{ padding: 16 }}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>
      )}

      {/* Image Modal */}
      <Modal
        visible={imageModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setImageModalVisible(false)}
      >
        <View style={styles(theme, fontScale, isDark).modalContainer}>
          <View style={[styles(theme, fontScale, isDark).modalContent, { backgroundColor: theme.colors.card }]}>
            {selectedHistoryItem?.imageUri && (
              <Image 
                source={{ uri: selectedHistoryItem.imageUri }} 
                style={styles(theme, fontScale, isDark).modalImage}
                resizeMode="contain"
              />
            )}
            {selectedHistoryItem && (
              <View style={styles(theme, fontScale, isDark).modalInfo}>
                <Text style={[styles(theme, fontScale, isDark).modalLabel, { color: theme.colors.text }]}>
                  {selectedHistoryItem.label}
                </Text>
                <Text style={[styles(theme, fontScale, isDark).modalScore, { color: theme.colors.gold }]}>
                  {(selectedHistoryItem.score * 100).toFixed(1)}% confidence
                </Text>
                {selectedHistoryItem.meaning && (
                  <Text style={[styles(theme, fontScale, isDark).modalMeaning, { color: theme.colors.textSecondary }]}>
                    {selectedHistoryItem.meaning}
                  </Text>
                )}
                <Text style={[styles(theme, fontScale, isDark).modalDate, { color: theme.colors.textSecondary }]}>
                  {selectedHistoryItem.timestamp && formatDate(selectedHistoryItem.timestamp)}
                </Text>
              </View>
            )}
            <TouchableOpacity
              style={[styles(theme, fontScale, isDark).modalCloseBtn, { backgroundColor: theme.colors.maroon }]}
              onPress={() => setImageModalVisible(false)}
            >
              <Text style={[styles(theme, fontScale, isDark).modalCloseText, { color: theme.colors.white }]}>
                Close
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = (theme, fontScale, isDark) => StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  permissionText: {
    fontSize: 18 * fontScale,
    marginBottom: 24,
    textAlign: 'center',
    lineHeight: 26 * fontScale,
  },
  permissionBtn: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    elevation: 3,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  permissionBtnText: {
    fontSize: 16 * fontScale,
    fontWeight: '600',
  },
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: 2,
    elevation: 2,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabText: {
    fontSize: 16 * fontScale,
    fontWeight: '600',
    marginLeft: 8,
  },
  cameraContainer: {
    flex: 1,
    position: 'relative',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  guideFrame: {
    width: width * 0.7,
    height: width * 0.7,
    borderWidth: 3,
    borderColor: theme.colors.gold,
    borderRadius: 20,
    borderStyle: 'dashed',
  },
  guideText: {
    marginTop: 20,
    fontSize: 16 * fontScale,
    fontWeight: '600',
    textAlign: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  controls: {
    position: 'absolute',
    bottom: 140,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
  },
  controlBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 70,
    height: 70,
    borderRadius: 35,
    elevation: 5,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  controlBtnText: {
    fontSize: 10 * fontScale,
    fontWeight: '600',
    marginTop: 4,
  },
  predictionBox: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    padding: 16,
    borderRadius: 16,
    borderWidth: 2,
    elevation: 5,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  predictionLabel: {
    fontSize: 24 * fontScale,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 4,
  },
  predictionScore: {
    fontSize: 16 * fontScale,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
  },
  predictionMeaning: {
    fontSize: 14 * fontScale,
    textAlign: 'center',
    marginBottom: 8,
  },
  predictionPlaceholder: {
    fontSize: 14 * fontScale,
    textAlign: 'center',
  },
  imagePreview: {
    marginTop: 12,
    alignSelf: 'center',
    borderRadius: 8,
    overflow: 'hidden',
  },
  previewImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  historyContainer: {
    flex: 1,
  },
  emptyHistory: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyHistoryText: {
    fontSize: 20 * fontScale,
    fontWeight: '600',
    marginTop: 16,
  },
  emptyHistorySubtext: {
    fontSize: 14 * fontScale,
    marginTop: 8,
    textAlign: 'center',
  },
  historyCard: {
    flexDirection: 'row',
    marginBottom: 16,
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    elevation: 2,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  historyImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  historyContent: {
    flex: 1,
    justifyContent: 'center',
  },
  historyLabel: {
    fontSize: 18 * fontScale,
    fontWeight: '700',
    marginBottom: 4,
  },
  historyScore: {
    fontSize: 14 * fontScale,
    fontWeight: '600',
    marginBottom: 4,
  },
  historyDate: {
    fontSize: 12 * fontScale,
  },
  deleteButton: {
    justifyContent: 'center',
    padding: 8,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    maxHeight: '90%',
    borderRadius: 20,
    padding: 20,
    elevation: 10,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  modalImage: {
    width: '100%',
    height: 300,
    borderRadius: 12,
    marginBottom: 16,
  },
  modalInfo: {
    marginBottom: 16,
  },
  modalLabel: {
    fontSize: 24 * fontScale,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  modalScore: {
    fontSize: 18 * fontScale,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  modalMeaning: {
    fontSize: 16 * fontScale,
    marginBottom: 8,
    textAlign: 'center',
    lineHeight: 24 * fontScale,
  },
  modalDate: {
    fontSize: 14 * fontScale,
    textAlign: 'center',
  },
  modalCloseBtn: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  modalCloseText: {
    fontSize: 16 * fontScale,
    fontWeight: '600',
  },
});
