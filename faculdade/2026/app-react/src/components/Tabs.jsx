import { useState } from 'react'






const Tabs = ({children, tabs}) => {
    const [activeTab, setActiveTab] = useState(tabs?.[0]?.key ?? "");
    return (
        <div className="tabs-container">
            <nav className="tabs-nav">
                {tabs.map((tab => 
                    <button
                        key={tab.key}
                        className={tab.key === activeTab ? "active" : ""}
                        onClick={() => setActiveTab(tab.key)}
                    >
                        {tab.title}
                    </button>
                ))}
            </nav>

            <div className="tabs-content">
                {tabs.map((tab) => (
                   tab.key === activeTab && <div
                        key={tab.key}
                        className={"tab-content"}>
                        {tab.content}
                    </div>
                ))}
            </div>
            {children}
        </div>
    )
}

export default Tabs
