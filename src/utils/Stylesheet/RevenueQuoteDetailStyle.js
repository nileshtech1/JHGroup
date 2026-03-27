import {StyleSheet} from 'react-native';
import Colors from '../../Assets/Style/Color';

const RevenueQuoteDetailStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black_bg_Theme,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  contentInner: {
    paddingBottom: 40,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.white_text_color,
  },
  hero: {
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 16,
    marginBottom: 18,
  },
  heroCanvas: {
    height: 150,
    width: '100%',
  },
  heroContent: {
    position: 'absolute',
    left: 16,
    right: 16,
    top: 20,
  },
  subtitle: {
    color: '#cbd5f5',
    marginTop: 4,
    fontSize: 13,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  metaText: {
    color: '#cbd5f5',
    fontSize: 12,
  },
  metaDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#cbd5f5',
    marginHorizontal: 8,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  amountCard: {
    flex: 1,
    backgroundColor: '#14161f',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 10,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#232636',
  },
  amountLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  amountValue: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white_text_color,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.white_text_color,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  infoCard: {
    backgroundColor: '#14161f',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#232636',
    overflow: 'hidden',
  },
  infoRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#232636',
  },
  infoLabel: {
    flex: 1,
    fontSize: 12,
    fontWeight: '700',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  infoValue: {
    flex: 1,
    fontSize: 15,
    color: Colors.white_text_color,
  },
  viewInvoiceButton: {
    backgroundColor: Colors.blue_theme_Color,
    paddingVertical: 10,
    marginTop: 20,
    borderRadius: 5,
    alignItems: 'center',
  },
  viewInvoiceButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
  },
  loaderContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
  },
  loaderText: {
    fontSize: 18,
    color: Colors.white_text_color,
    marginTop: 10,
  },
  downloadButton: {
    backgroundColor: '#1d4ed8',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },

  downloadButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContentView: {
    width: '60%',
    height: 70,
    backgroundColor: '#000',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalText: {
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  hiddenWebView: {
    // For the WebView that triggers download but isn't visible
    width: 0,
    height: 0,
    opacity: 0,
  },
});

export default RevenueQuoteDetailStyle;
