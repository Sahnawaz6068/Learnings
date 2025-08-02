import { RecoilRoot, selector, useRecoilState, useRecoilValue } from "recoil";
import "./App.css";
import { job, message, network, notification, totalCountAtom } from "./atom";
import { useMemo } from "react";

function App() {
  return (
    <RecoilRoot>
      <Nav />
    </RecoilRoot>
  );
}

export default App;

function Nav() {
  const neworkNotificationCount = useRecoilValue(network);
  const jobCount = useRecoilValue(job);
  // const messageCount=useRecoilValue(message);
  const [messageCount, setMessageCount] = useRecoilState(message);
  const notificationCount = useRecoilValue(notification);
  const totlaNotification =useRecoilValue(totalCountAtom)
  const totalNotificationCount = useMemo(() => {
    return (
      neworkNotificationCount + jobCount + messageCount + notificationCount
    );
  }, []);
  return (
    <>
      <button>Home</button>

      <button>
        My Network (
        {neworkNotificationCount > 100 ? "99+" : neworkNotificationCount}){" "}
      </button>
      <button>Job ({jobCount})</button>
      <button>Messaging ({messageCount})</button>
      <button>Notification ({notificationCount})</button>

      <button>Me ({totalNotificationCount},{totlaNotification})</button>
      <button onClick={() => setMessageCount((c) => c + 1)}>
        Send message
      </button>
    </>
  );
}
