import { StyleSheet } from "react-native";
import Colors from "../../Assets/Style/Color";

const StartStoreStyle = StyleSheet.create({
    container : {
       flex: 1,
       backgroundColor : Colors.black_bg_Theme
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContent: {
      width: '92%',
      backgroundColor: '#0F141B',
      borderRadius: 16,
      padding: 22,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#1E2630',
      shadowColor: '#000',
      shadowOpacity: 0.35,
      shadowOffset: {width: 0, height: 10},
      shadowRadius: 18,
      elevation: 10,
    },
    modalTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: '#E6E9EF',
      textAlign: 'center',
      marginTop: 8,
    },
    modalSubtitle: {
      fontSize: 14,
      color: '#9AA3B2',
      textAlign: 'center',
      marginTop: 6,
      marginBottom: 16,
    },
    modalActions: {
      flexDirection: 'row',
      justifyContent: 'center',
      width: '100%',
    },
    modalButton: {
      width: '100%',
      marginTop: 6,
      paddingVertical: 13,
      borderRadius: 12,
      alignItems: 'center',
    },
    confirmButton: {
      backgroundColor: '#1D6DFF',
      borderWidth: 1,
      borderColor: '#2C7CFF',
      shadowColor: '#1D6DFF',
      shadowOpacity: 0.35,
      shadowOffset: {width: 0, height: 8},
      shadowRadius: 14,
      elevation: 8,
    },
    buttonText: {
      color: '#F2F6FF',
      fontSize: 16,
      fontWeight : '700',
      letterSpacing: 0.4,
    },
    emojiContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      marginBottom: 20,
      width: '100%',
    },
    emojiItem: {
      alignItems: 'center',
      width: '30%',
      paddingVertical: 10,
      marginBottom: 10,
      borderRadius: 12,
    },
    selectedEmoji: {
      borderWidth: 2,
      borderColor: Colors.blue_theme_Color,
      backgroundColor: '#121A24',
      shadowColor: '#000',
      shadowOpacity: 0.2,
      shadowRadius: 8,
      shadowOffset: {width: 0, height: 4},
      elevation: 4,
    },
    emojiIconWrap: {
      width: 44,
      height: 44,
      borderRadius: 22,
      borderWidth: 1.5,
      backgroundColor: '#121820',
      justifyContent: 'center',
      alignItems: 'center',
    },
    emojiLabel: {
      fontSize: 12,
      fontWeight: 'bold',
      marginTop: 8,
    },
    time: {
      color: '#A7B4C8',
      fontWeight: '600',
      fontSize: 14,
    },
    timeRow: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    scaleBadge: {
      paddingVertical: 4,
      paddingHorizontal: 10,
      borderRadius: 999,
    },
    scaleBadgeText: {
      color: '#0B0D10',
      fontWeight: 'bold',
      fontSize: 12,
    },
    noTextContainer : {
      flex : 1,
      justifyContent : 'center',
      alignItems : 'center'
    },
    noText : {
      fontSize : 16,
      color : Colors.white_text_color,
      textAlign : 'center'
    },
    animation: {
      width: "100%",
      height: 120,
      // backgroundColor : Colors.black_bg_Theme,
    },
    loaderContainer: {
      position: 'absolute', 
      top: 0, 
      left: 0, 
      right: 0, 
      bottom: 0, 
      justifyContent: 'center', 
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      zIndex: 9999,
    },
  });
export default StartStoreStyle;
