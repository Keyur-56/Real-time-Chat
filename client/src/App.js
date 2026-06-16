import Messenger from "./components/Messenger";

import { GoogleOAuthProvider } from '@react-oauth/google';

import AccountProvider from "./context/AccountProvider";

function App() {

  const clientId = '310718394221-rji9idoktvdkor9333u2ebv05ila3iba.apps.googleusercontent.com'

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <AccountProvider>
        <Messenger/>
      </AccountProvider>
    </GoogleOAuthProvider>
  );
}

export default App;
