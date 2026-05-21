import { useLocation } from 'react-router-dom';
import Card from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
export default function PlaceholderPage(){ const path=useLocation().pathname; const title=path.split('/').filter(Boolean).map(x=>x.replace('-', ' ')).join(' / '); return <Card><h1 className="text-3xl font-black capitalize">{title}</h1><p className="mt-3 text-neutral-600">This screen is prepared with dummy data now. Later it will connect to the backend API endpoint for this module.</p><div className="mt-6 flex gap-3"><Button>Primary action</Button><Button variant="green">Confirm</Button><Button variant="red">Delete</Button></div></Card> }
