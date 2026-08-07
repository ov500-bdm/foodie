export type RootStackParamList = {
  Splash: undefined;
  AuthStack: undefined;
  MainTabs: { screen?: keyof MainTabParamList };
};

export type MainTabParamList = {
  HomeTab: undefined;
  SearchTab: undefined;
  CartTab: undefined;
  OrdersTab: undefined;
  ProfileTab: undefined;
};
