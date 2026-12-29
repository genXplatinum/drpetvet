import { Component, lazy, Suspense, useRef, useState } from 'react';
import Icon from './Icon';
const Scene = lazy(() => import('./three/Scene'));

class Fallback extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return {failed:true}; }
  render() {
    return this.state.failed
      ? <img src="/angna-800.webp" alt="The illustrated courtyard. 3D is unavailable on this device."/>
      : this.props.children;
  }
}

export default function Courtyard() {
  const dialog = useRef(null);
  const [shown, setShown] = useState(false);
  return (
    <>
      <button type="button" className="text-link" onClick={() => { setShown(true); dialog.current.showModal(); }}>
        See the 3D courtyard <Icon name="arrow" size={21}/>
      </button>
      <dialog ref={dialog} aria-label="Animals in the courtyard" className="yard"
        onClick={e=> { if (e.target === dialog.current) dialog.current.close(); }} onClose={()=>setShown(false)}>
        <div className="yard-scene">
          {shown && <Fallback><Suspense fallback={<p role="status">Opening the courtyard…</p>}><Scene/></Suspense></Fallback>}
        </div>
        <button type="button" onClick={()=>dialog.current.close()} aria-label="Close courtyard">×</button>
      </dialog>
    </>
  );
}
