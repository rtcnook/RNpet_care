import type { PropsWithChildren } from "react";
import { SafeAreaProvider } from 'react-native-safe-area-context';
import "./app.css";

function App({ children }: PropsWithChildren) {
  return (
    <SafeAreaProvider>
      {children}
    </SafeAreaProvider>
  );
}

export default App;
