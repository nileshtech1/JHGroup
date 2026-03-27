import { StyleSheet } from "react-native";
import Colors from "../../Assets/Style/Color";

const RevenueRevenueStyle = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.black_bg_Theme,
    },
    contentContainer: {
      flex: 1,
      marginHorizontal: 10,
    },
    chartContainer: {
      marginTop: 10,
      marginBottom: 16,
      alignItems: 'center',
    },
    chartCard: {
      borderRadius: 16,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: '#1f2937',
      backgroundColor: 'transparent',
    },
    chartCanvas: {
      height: 240,
      width: '100%',
    },
    chartContent: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 8,
    },
    chartTitleRow: {
      alignItems: 'center',
      marginBottom: 8,
    },
    chartTitle: {
      color: Colors.white_text_color,
      fontSize: 16,
      fontWeight: '700',
    },
    chartSubtitle: {
      color: '#94a3b8',
      fontSize: 12,
      marginTop: 2,
    },
    centerLabel: {
      fontWeight: '700',
      textAlign: 'center',
      color: '#fff',
      fontSize: 12,
    },
    chartContainer1: {
      marginVertical: 5,
      alignItems: 'center',
      backgroundColor: Colors.white_text_color,
    },
    barChartContent: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 10,
    },
    tabContainer: {
      flex: 1,
      marginTop: 10,
    },
    tabHeader: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      backgroundColor: Colors.grey_bg_Color,
      borderRadius: 10,
      shadowColor: '#000',
      shadowOpacity: 0.2,
      shadowOffset: { width: 0, height: 4 },
      elevation: 6,
      // marginBottom: 20,
      borderWidth: 1,
      borderColor: '#333',
    },
    tabButton: {
      flex: 1,
      alignItems: 'center',
      padding: 10,
    },
    activeTab: {
      backgroundColor: Colors.blue_theme_Color,
      paddingHorizontal: 10,
      paddingVertical: 5,
      justifyContent: 'center',
      borderRadius: 5,
    },
    tabText: {
      color: Colors.white_text_color,
      fontSize: 14,
      fontWeight: 'bold',
      fontFamily: 'serif',
      textAlign: 'center',
    },
    activeTabText: {
      fontWeight: 'bold',
      color: '#FFFFFFFF',
      textAlign: 'center',
    },
    tabContent: {
      flex: 1,
      marginTop: 5,
    },
    legendContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginTop: 10,
    },
    legendItem: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    legendColor: {
      width: 12,
      height: 12,
      borderRadius: 6,
      marginRight: 6,
      borderWidth: 1,
      borderColor: '#111827',
    },
    legendText: {
      color: Colors.white_text_color,
      fontSize: 12,
      marginRight : 8
    },
    barContainer: {
      flexDirection: 'row',
      justifyContent: 'space-evenly',
      backgroundColor: Colors.grey_bg_Color,
      shadowColor: '#000',
      shadowOpacity: 0.2,
      shadowOffset: { width: 0, height: 4 },
      elevation: 6,
      borderWidth: 1,
      borderColor: '#333',
      alignItems: 'center',
      marginBottom: 10,
      marginHorizontal: 10,
      paddingVertical: 10,
      borderRadius: 10,
    },
    legendDot: {
      height: 12,
      width: 12,
      borderRadius: 6,
      marginRight: 8,
    },
    text: {
      color: Colors.white_text_color,
      marginRight : 10
    },
     noDataContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        height: 150,
        backgroundColor: Colors.grey_bg_Color,
        borderRadius: 10,
        marginVertical: 10,
        padding: 20,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 4 },
        elevation: 6,
        borderWidth: 1,
        borderColor: '#333',
      },
    
      noDataText: {
        color: '#888',
        fontSize: 14,
      },
  });

export default RevenueRevenueStyle;
