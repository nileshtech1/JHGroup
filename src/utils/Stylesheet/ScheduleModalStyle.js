import { Dimensions, StyleSheet } from "react-native";
import Colors from "../../Assets/Style/Color";
const { height } = Dimensions.get('window'); // Get screen dimensions


const ScheduleModalStyle = StyleSheet.create({
    modalContainer: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
    },
    backgroundPressable: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
    },
    modalContentContainer: {
        backgroundColor: '#04080F',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: 18,
        paddingTop: 10,
        paddingBottom: 16,
        height: height * 0.78,
    },
    scrollableContent: {
        paddingBottom: 20,
    },
    modalHandle: {
        width: 56,
        height: 5,
        borderRadius: 10,
        alignSelf: 'center',
        backgroundColor: '#33415D',
        marginBottom: 12,
    },
    modalText: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#E6EEFF',
        marginBottom: 4,
        textAlign: 'left',
    },
    modalSubText: {
        fontSize: 13,
        color: '#8B99B4',
        marginBottom: 14,
    },
    sectionLabel: {
        fontSize: 12,
        color: '#7D8CAA',
        marginBottom: 8,
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 0.8,
    },
    typeSelectorRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 14,
        gap: 8,
    },
    typeOption: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#26334E',
        borderRadius: 14,
        backgroundColor: '#0C1422',
        minHeight: 44,
        paddingHorizontal: 10,
        width: '31%',
    },
    typeOptionActive: {
        borderColor: '#2F76F2',
        backgroundColor: '#0F203E',
        shadowColor: '#18396F',
        shadowOpacity: 0.2,
        shadowOffset: {width: 0, height: 3},
        shadowRadius: 6,
        elevation: 3,
    },
    typeIcon: {
        marginRight: 5,
    },
    typeOptionText: {
        fontSize: 12,
        color: '#C0CBDF',
        fontWeight: '600',
        textAlign: 'center',
    },
    typeOptionTextActive: {
        color: '#80AEFF',
    },
    sectionCard: {
        backgroundColor: '#0A111F',
        borderRadius: 14,
        padding: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#1C2A46',
        shadowColor: '#000000',
        shadowOpacity: 0.3,
        shadowOffset: {width: 0, height: 4},
        shadowRadius: 8,
        elevation: 2,
    },
    dropdownWrapper: {
        marginBottom: 2,
    },
    label: {
        fontSize: 14,
        color: '#A8B6D0',
        marginBottom: 6,
        fontWeight : '700'
    },
    inputWithIcon: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#253451',
        borderRadius: 12,
        paddingHorizontal: 12,
        backgroundColor: '#04080F',
        minHeight: 50,
    },
    iconMargin: {
        marginRight: 8,
    },
    inputField: {
        flex: 1,
        fontSize: 15,
        color: '#E6EEFF',
        paddingVertical: 10,
    },
    CustomerDropdown: {
        maxHeight: 150,
        borderWidth: 1,
        borderColor: '#253451',
        borderRadius: 12,
        marginTop: 4,
        backgroundColor: '#0A111F',
    },
    dropdownItem: {
        paddingVertical: 11,
        paddingHorizontal: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#1C2A46',
    },
    dropdownText: {
        fontSize: 14,
        color: '#D4DDF0',
        fontWeight: '600',
    },
    dropdownTextSmall: {
        fontSize: 12,
        color: '#7E8EAA',
    },
    currentAddressWrap: {
        marginTop: 8,
        backgroundColor: '#111D32',
        borderWidth: 1,
        borderColor: '#294678',
        borderRadius: 10,
        padding: 10,
    },
    currentAddressText: {
        fontSize: 13,
        color: '#C3D5F2',
        lineHeight: 18,
    },
    timeSelectionContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 8,
        marginTop: 2,
    },
    timeBlock: {
        flex: 1,
    },
    openButton: {
        backgroundColor: '#173B72',
        paddingVertical: 12,
        paddingHorizontal: 12,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#2A5DAD',

    },
    timeIcon: {
        marginRight: 6,
    },
    buttonText: {
        color: Colors.white_text_color,
        fontSize: 15,
        fontWeight: 'bold',
    },
    buttonsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 10,
    },
    button1: {
        backgroundColor: '#111A2C',
        paddingVertical: 13,
        paddingHorizontal: 14,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '48%',
        borderWidth: 1,
        borderColor: '#2A3957',
    },
    button2: {
        backgroundColor: '#1D5E43',
        paddingVertical: 13,
        paddingHorizontal: 14,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '48%',
        borderWidth: 1,
        borderColor: '#2C8A62',
    },
    cancelButtonText: {
        color: '#C0CBDF',
        fontSize: 15,
        fontWeight: '700',
    },
    actionIcon: {
        marginRight: 6,
    },

    timeRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
      },
      timeLabel: {
        color: Colors.white_text_color,
        marginBottom: 5,
      },
      toggleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 12,
        marginBottom: 10,
      },
      toggleLabel: {
        color: Colors.black_bg_Theme,
        fontSize: 16,
        // No marginRight here, as it's space-between
      },
      switchWithLabels: { // New style for the container of switch and labels
          flexDirection: 'row',
          alignItems: 'center',
      },
      toggleStateLabel: { // Style for YES/NO text
          fontSize: 14,
          color: '#7E8EAA',
          fontWeight: 'bold',
      },
      activeToggleLabel: { // Style for the active label
          color: '#7DB0FF',
      },
      switch: { // Style for the switch itself to add spacing
          marginHorizontal: 5, // Space between switch and labels
          borderWidth: 1,
          borderColor: '#2A3957',
          },
          AddressInput : {
            borderWidth: 1,
            borderColor: '#253451',
            borderRadius: 10,
            padding: 10,
            marginHorizontal: 0,
            height: 80,
            backgroundColor: '#04080F',
          },
          addressInputField: {
            color: '#E6EEFF',
            paddingVertical: 6,
            fontSize: 14,
            textAlignVertical: 'top',
          },
          clearIcon: {
            marginLeft: 6,
          },
});

export default ScheduleModalStyle;
