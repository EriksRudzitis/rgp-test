import { type ReactNode } from "react";
import { IntlProvider } from "react-intl";
import lv from "~/intl/locales/lv";

const IntlWrapper = ({ children }: { children: ReactNode }) => (
  <IntlProvider locale="lv" messages={lv}>
    {children}
  </IntlProvider>
);

export default IntlWrapper;
