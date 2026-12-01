import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Buffer from './components/Buffer';
import Login from './components/Login';
import Register from './components/Register';
import Collections from './components/Collections';
import CollectionDetails from './components/CollectionDetails';
import EditDetails from './components/EditDocument';
import './css/design-tokens.css';
import './css/login.css';
import { ToastProvider } from './components/Toast';

function App() {
    return (
        <ToastProvider>
            <div className="app-container">
                <Router>
                    <Routes>
                        <Route path="/" element={<Buffer />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/collections" element={<Collections />} />
                        <Route path="/collections/:name" element={<CollectionDetails />} />
                        <Route path="/collections/:collectionName/edit/:id" element={<EditDetails />} />
                    </Routes>
                </Router>
            </div>
        </ToastProvider>
    );
}

export default App;
