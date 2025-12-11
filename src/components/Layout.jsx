import React from 'react';

const Layout = ({ children }) => {
    return (
        <div>
            <header style={{
                height: 'var(--header-height)',
                borderBottom: '1px solid var(--glass-border)',
                background: 'var(--glass-bg)',
                backdropFilter: 'blur(10px)',
                position: 'sticky',
                top: 0,
                zIndex: 100
            }}>
                <div className="container" style={{
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                }}>
                    <h1 className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>QuizMaker</h1>
                    <nav>
                        {/* Navigation items will go here */}
                    </nav>
                </div>
            </header>
            <main className="container" style={{ padding: '2rem 2rem' }}>
                {children}
            </main>
        </div>
    );
};

export default Layout;
