const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/app/components/panels/UserPanel.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Add draftData state
content = content.replace(
    /const \[activeTab, setActiveTab\] = React.useState<'profile' \| 'design'>\('profile'\);/,
    `const [draftData, setDraftData] = React.useState<BusinessCardData>(cardData);\n    const [activeTab, setActiveTab] = React.useState<'profile' | 'design'>('profile');`
);

// 2. Fix handleImageUpload
content = content.replace(
    /setCardData\({ \.\.\.cardData, avatar: reader\.result as string }\);/g,
    `setDraftData({ ...draftData, avatar: reader.result as string });`
);

// 3. Fix handleAddLink
content = content.replace(
    /const category = newLink\.category as keyof typeof cardData\.links;/g,
    `const category = newLink.category as keyof typeof draftData.links;`
);
content = content.replace(
    /setCardData\(\{([\s\S]*?)links: \{([\s\S]*?)\[category\]: \[\.\.\.\(cardData\.links\?\.\[category\] \|\| \[\]\), \{ platform: newLink\.platform, url: newLink\.url \}\],([\s\S]*?)\},([\s\S]*?)\}\);/g,
    `setDraftData({$1links: {$2[category]: [...(draftData.links?.[category] || []), { platform: newLink.platform, url: newLink.url }],$3},$4});`
);
content = content.replace(
    /\.\.\.cardData,/g,
    `...draftData,`
);
content = content.replace(
    /\.\.\.cardData\.links/g,
    `...draftData.links`
);

// 4. Fix handleDeleteLink
content = content.replace(
    /const cat = category as keyof typeof cardData\.links;/g,
    `const cat = category as keyof typeof draftData.links;`
);
content = content.replace(
    /const updatedLinks = \[\.\.\.\(cardData\.links\?\.\[cat\] \|\| \[\]\)\];/g,
    `const updatedLinks = [...(draftData.links?.[cat] || [])];`
);
content = content.replace(
    /setCardData\(\{([^}]*)\}\);/g,
    function (match) {
        // Only replace inside the link handlers
        if (match.includes('links: { ...cardData.links')) {
            return match.replace(/setCardData/, 'setDraftData').replace(/\.\.\.cardData/g, '...draftData');
        }
        return match;
    }
);

// 5. Fix handleUpdateLink
content = content.replace(
    /const linksForCat = \(cardData\.links\?\.\[cat\] \|\| \[\]\) as SocialLink\[\];/g,
    `const linksForCat = (draftData.links?.[cat] || []) as SocialLink[];`
);

// 6. JSX edits
// value={cardData.name} -> value={draftData.name}
content = content.replace(/value=\{cardData\./g, 'value={draftData.');
content = content.replace(/cardData\.avatar \?/g, 'draftData.avatar ?');
content = content.replace(/src=\{cardData\.avatar\}/g, 'src={draftData.avatar}');
content = content.replace(/cardData\.logo/g, 'draftData.logo');

// setCardData({ ...cardData, ...e.target.value })
content = content.replace(/setCardData\(\{ \.\.\.cardData,/g, 'setDraftData({ ...draftData,');

// Array map links
content = content.replace(/\(cardData\.links\?\.\[cat\]/g, '(draftData.links?.[cat]');

// 7. Add Save Button
const saveButtonHtml = `                                </div>
                            </div>
                            
                            <div className="flex justify-end pt-8 border-t border-slate-200">
                                <Button 
                                    onClick={() => {
                                        setCardData(draftData);
                                        toast.success("Profile saved and applied to card context!");
                                        setActiveTab('design');
                                    }}
                                    className="h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-500/20 text-white font-black uppercase tracking-widest px-8"
                                >
                                    Save Identity & View Card
                                </Button>
                            </div>
                        </div>
                    </ScrollArea>`;

content = content.replace(/                                <\/div>\n                            <\/div>\n                        <\/div>\n                    <\/ScrollArea>/, saveButtonHtml);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Successfully refactored UserPanel.tsx to use draftData mode.');
