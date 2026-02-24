export type RootStackParamList = {
  Splash: undefined;
  AuthStack: undefined;
  MainApp: undefined;
};

export type AuthStackParamList = {
  GetStarted: undefined;
  Login: undefined;
  SignUp: undefined;
};

export type ChatAttachment = {
  id: string;
  name: string;
  type: 'image' | 'document';
  uri?: string;
};

export type MainDrawerParamList = {
  Home: undefined;
  Menu: undefined;
  Chat:
    | {
        initialMessage?: string;
        initialAttachments?: ChatAttachment[];
        autoSend?: boolean;
        requestId?: string;
      }
    | undefined;
  Wallet: undefined;
  Orders: undefined;
  Contacts: undefined;
  Settings: undefined;
  Profile: undefined;
  Security: undefined;
  HelpFAQ: undefined;
  Personalization: undefined;
};
