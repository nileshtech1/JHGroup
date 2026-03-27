import { StyleSheet } from "react-native";
import Colors from "../../../Assets/Style/Color";

const EditProfileStyle = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.black_bg_Theme,
    },
    contentContainer: {
      flex: 1,
      paddingHorizontal: 20,
      marginTop: 10,
    },
    saveButton: {
      backgroundColor: Colors.blue_theme_Color,
      padding: 15,
      borderRadius: 5,
      alignItems: 'center',
      marginTop: 20,
      marginBottom: 20,
    },
    saveText: {
      color: '#fff',
      fontSize: 16,
    },
    img: {
      width: '100%',
      height: 100,
      borderRadius: 50,
    },
    imgContainer: {
      width: 100,
      height: 100,
      borderRadius: 50,
      justifyContent: 'center',
      alignSelf: 'center',
    },
    plusIcon: {
      position: 'absolute',
      left: 70,
      top: 75,
      // backgroundColor: Colors.blue_theme_Color,
      borderRadius: 20,
      paddingHorizontal: 5,
      paddingVertical: 2,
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
    dropdownWrapper: {
      flex: 1,
      position: 'relative',
    },
    dropdown: {
      position: 'absolute',
      top: 80,
      left: 0,
      right: 0,
      backgroundColor: Colors.blue_theme_Color,
      borderWidth: 0.5,
      borderColor: '#ccc',
      borderRadius: 5,
      zIndex: 1,
      elevation: 1,
      height: 'auto',
      maxHeight: 200,
    },
    dropdownItem: {
      padding: 10,
      borderBottomWidth: 0.5,
      borderBottomColor: '#ccc',
    },
    dropdownText: {
      fontSize: 16,
      color: '#fff',
    },
    button: {
      marginTop: 16,
      marginBottom: 40,
      borderRadius: 10,
      backgroundColor: Colors.blue_theme_Color,
    },
    inputWithIcon: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 0.7,
      borderColor: '#7E7C7CFF',
      borderRadius: 5,
      height: 50,
      paddingHorizontal: 10,
      marginBottom: 8,
      backgroundColor: Colors.black_bg_Theme,
      marginRight: 5,
    },
    label: {
      fontSize: 14,
      color: Colors.white_text_color,
      marginBottom: 4,
      marginVertical: 5,
    },
  });

export default EditProfileStyle;