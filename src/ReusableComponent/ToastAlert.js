import React, { useState, useEffect } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import Colors from '../Assets/Style/Color';

const TOAST_DISPLAY_DURATION = 1000;

const ToastAlert = ({ message, visible, onClose }) => {
  const [slideAnim] = useState(new Animated.Value(-100));

  useEffect(() => {
    let timer;

    if (visible) {
      // Slide-in animation
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start();

      // Auto close toast
      timer = setTimeout(() => {
        onClose();
      }, TOAST_DISPLAY_DURATION);
    }

    return () => {
      clearTimeout(timer);
      slideAnim.stopAnimation();
    };
  }, [visible, onClose, slideAnim]);

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.toastContainer,
        { transform: [{ translateX: slideAnim }] },
      ]}
    >
      <Text style={styles.toastText}>{message}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  toastContainer: {
    position: 'absolute',
    top: 70,
    left: 0,
    right: 100,
    marginHorizontal: 20,
    backgroundColor: Colors.white_text_color,
    padding: 15,
    borderRadius: 10,
    zIndex: 1000,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  toastText: {
    color: Colors.black_text_color,
    fontSize: 16,
    textAlign: 'center',
  },
});

export default ToastAlert;
