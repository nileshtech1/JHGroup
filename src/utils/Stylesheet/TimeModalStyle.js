import { StyleSheet } from "react-native";
import Colors from "../../Assets/Style/Color";

const TimeModalStyle = StyleSheet.create({
    modalContainer: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContent: {
      width: '88%',
      backgroundColor: '#ffffff',
      borderRadius: 16,
      paddingVertical: 22,
      paddingHorizontal: 18,
      borderWidth: 1,
      borderColor: '#E3E7F2',
      shadowColor: '#000',
      shadowOpacity: 0.18,
      shadowOffset: {width: 0, height: 10},
      shadowRadius: 18,
      elevation: 8,
    },
    header: {
      alignItems: 'center',
      marginBottom: 12,
    },
    title: {
      fontSize: 14,
      letterSpacing: 1.2,
      color: Colors.blue_theme_Color,
      fontWeight: '700',
      textTransform: 'uppercase',
    },
    timerText: {
      fontSize: 40,
      fontWeight: '700',
      color: Colors.theme_background_dark,
      marginBottom: 6,
      textAlign: 'center',
    },
    timerSubText: {
      fontSize: 12,
      color: Colors.gray_text_color,
      textAlign: 'center',
    },
    buttonRow: {
      flexDirection: 'row',
      gap: 10,
      marginTop: 18,
    },
    stopButton: {
      flex: 1,
      backgroundColor: Colors.blue_theme_Color,
      paddingVertical: 12,
      borderRadius: 12,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: Colors.blue_theme_Color,
    },
    stopButtonPause: {
      flex: 1,
      backgroundColor: Colors.pink_theme_color,
      paddingVertical: 12,
      borderRadius: 12,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: Colors.pink_theme_color,
    },
    stopButtonresume: {
      flex: 1,
      backgroundColor: Colors.green_color,
      paddingVertical: 12,
      borderRadius: 12,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: Colors.green_color,
    },
    stopButtonText: {
      color: '#ffffff',
      fontWeight: '700',
      fontSize: 15,
    },
    Title: {
      fontSize: 16,
      fontWeight: 'bold',
      color: Colors.theme_background_dark,
      textAlign: 'center',
    },
    CustomerName: {
      fontSize: 16,
      fontWeight: 'bold',
      color: Colors.theme_background_dark,
      textAlign: 'center',
    },
    Date: {
      fontSize: 16,
      fontWeight: 'bold',
      color: Colors.theme_background_dark,
    },
    Day: {
      fontSize: 16,
      fontWeight: 'bold',
      color: Colors.theme_background_dark,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      padding: 5,
    },
  });
export default TimeModalStyle;
