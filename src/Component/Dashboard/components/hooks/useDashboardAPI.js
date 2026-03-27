import {useEffect} from 'react';
import {useDispatch} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {GetCustomerListApi} from '../../../../Redux/API/GetCustomerListApi';
import {ProfitLossApi} from '../../../../Redux/API/Profit&LossApi';
import {GetXeroSentQuotesApi,UpdateQuoteSerialNoApi} from '../../../../Redux/API/XeroQuoteApi';
import {GetCountryListApi} from '../../../../Redux/API/GetCountryApi';
import {GetTutorialCatApi} from '../../../../Redux/API/GetTutorialCatApi';
import {GetStockApi} from '../../../../Redux/API/GetStockApi';
import {UserDetailsApi} from '../../../../Redux/API/GetUserDetailsApi';
import {GetScheduleApi} from '../../../../Redux/API/GetScheduleApi';
import {GetAllTimetrackingApi, GetTimetrackingApi} from '../../../../Redux/API/GetTimeTrackedApi';
import {GetInvoiceUrl} from '../../../../Redux/API/GetInvoiceApi';
import {GetFinishedJobApi} from '../../../../Redux/API/GetFinishedApi';
import {GetAccountApi} from '../../../../Redux/API/GetAccountsApi';
import {GetItemsApi} from '../../../../Redux/API/GetItemsApi';
import {GetTrailBalanceApi} from '../../../../Redux/API/GettrailbalanceApi';
import {GetBrandingThemeApi} from '../../../../Redux/API/BrandingThemeApi';
import {GetDocumentListApi} from '../../../../Redux/API/GetDocumentListApi';
import {GetFranchiseDocumentApi,GetRiskAssesmentDocumentApi} from '../../../../Redux/API/GetJHGroupDocumentApi';
import {NotificationQuoteStatusUpdateApi} from '../../../../Redux/API/NotificationQuoteStatusUpdateApi';
import {GetQuotationListApi} from '../../../../Redux/API/GetQuotationListApi';
import {GetStateApi} from '../../../../Redux/API/GetStateApi';
import {Alert} from 'react-native';
import {GetHazardApi} from '../../../../Redux/API/GetHazardApi';

const useDashboardAPI = (LoginData, id2, setLoading, setRefreshing) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchData = async () => {
      if (LoginData.status === true) {
        setLoading?.(true);
        const token = LoginData.token;
        const id = LoginData?.user?.id;
        const id2 = await AsyncStorage.getItem('current_job');
        const user = LoginData?.user;
        const postData = getStartAndEndOfMonth();

        const franchiseid = {
          franchise_id: id,
        };

        try {
          await AsyncStorage.setItem('User', JSON.stringify(user));
          await AsyncStorage.setItem('Token', JSON.stringify(token));

          if (token) {
            const res = await dispatch(ProfitLossApi(postData));
            if (res?.payload?.error?.includes('TokenExpired')) {
              Alert.alert(
                'Xero Token Expired',
                'Your Xero token has expired. Please reconnect your Xero account.',
                [{text: 'OK'}],
              );
              return;
            }

              await dispatch(NotificationQuoteStatusUpdateApi({token, franchiseid}));
              await dispatch(GetInvoiceUrl({token, franchiseid}));
              await dispatch(GetScheduleApi({token, franchiseid}));
              await dispatch(GetCustomerListApi({token, franchiseid}));
              await dispatch(GetXeroSentQuotesApi({token, franchiseid}));
              await dispatch(UpdateQuoteSerialNoApi({token, franchiseid}));
              await dispatch(GetItemsApi({token, franchiseid}));
              await dispatch(GetBrandingThemeApi({token, franchiseid}));
              await dispatch(GetHazardApi(token));
              await dispatch(GetCountryListApi());
              await dispatch(GetStateApi());
              await dispatch(GetTutorialCatApi(token));
              await dispatch(GetStockApi(token));
              await dispatch(UserDetailsApi(token));
              await dispatch(GetTimetrackingApi({id2, token}));
              await dispatch(GetAllTimetrackingApi({token, franchiseid}));
              await dispatch(GetQuotationListApi({token, id}));
              await dispatch(GetFinishedJobApi({token, franchiseid}));
              await dispatch(GetAccountApi({token, franchiseid}));
              await dispatch(GetTrailBalanceApi({token, franchiseid}));
              await dispatch(GetDocumentListApi({token, franchiseid}));
              await dispatch(GetFranchiseDocumentApi(token));
              await dispatch(GetRiskAssesmentDocumentApi(token));
                
          }
        } catch (error) {
          console.error('Error in Dashboard API:', error);
        } finally {
          setRefreshing?.(false);
          setLoading?.(false);
        }
      }
    };

    fetchData();
  }, []);

  const getStartAndEndOfMonth = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();

    const fromDate = new Date(year, month, 1);
    const toDate = new Date(year, month + 1, 0);

    const formatDate = date =>
      `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
        2,
        '0',
      )}-${String(date.getDate()).padStart(2, '0')}`;

    return {
      fromDate: formatDate(fromDate),
      toDate: formatDate(toDate),
      franchise_id: LoginData?.user?.id,
    };
  };
};

export default useDashboardAPI;
