export interface FamilyMember {
  id: string;
  name: string;
  nickname: string | null;
  email: string | null;
  phoneNumber: string | null;
  familyPhoto: string | null;
  occupation: string | null;
  hometown: string | null;
  currentPlace: string | null;
  profileUrl: string | null;
  father: string | null;
  mother: string | null;
  spouse: string | null;
  familySide: "groom" | "bride";
  order: number | null;
}

export const familyMembers: FamilyMember[] = [
  {
    "nickname": null,
    "email": null,
    "phoneNumber": null,
    "familyPhoto": null,
    "occupation": null,
    "hometown": null,
    "currentPlace": null,
    "profileUrl": null,
    "order": null,
    "id": "groom",
    "name": "Hasanuzamaan",
    "father": "groom-father",
    "mother": "groom-mother",
    "spouse": "bride",
    "familySide": "groom"
  },
  {
    "nickname": null,
    "email": null,
    "phoneNumber": null,
    "familyPhoto": null,
    "occupation": null,
    "hometown": null,
    "currentPlace": null,
    "profileUrl": null,
    "order": null,
    "id": "bride",
    "name": "Shabanu Yasmin",
    "father": "bride-father",
    "mother": "bride-mother",
    "spouse": "groom",
    "familySide": "bride"
  },
  {
    "nickname": null,
    "email": null,
    "phoneNumber": null,
    "familyPhoto": null,
    "occupation": null,
    "hometown": null,
    "currentPlace": null,
    "profileUrl": null,
    "order": null,
    "id": "groom-father",
    "name": "Mr. Abdul Nazar",
    "father": null,
    "mother": null,
    "spouse": "groom-mother",
    "familySide": "groom"
  },
  {
    "nickname": null,
    "email": null,
    "phoneNumber": null,
    "familyPhoto": null,
    "occupation": null,
    "hometown": null,
    "currentPlace": null,
    "profileUrl": null,
    "order": null,
    "id": "groom-mother",
    "name": "Mrs. Shanitha Nazar",
    "father": null,
    "mother": null,
    "spouse": "groom-father",
    "familySide": "groom"
  },
  {
    "nickname": null,
    "email": null,
    "phoneNumber": null,
    "familyPhoto": null,
    "occupation": null,
    "hometown": null,
    "currentPlace": null,
    "profileUrl": null,
    "order": null,
    "id": "hashi",
    "name": "Hashi Rahman",
    "father": "groom-father",
    "mother": "groom-mother",
    "spouse": null,
    "familySide": "groom"
  },
  {
    "nickname": null,
    "email": null,
    "phoneNumber": null,
    "familyPhoto": null,
    "occupation": null,
    "hometown": null,
    "currentPlace": null,
    "profileUrl": null,
    "order": null,
    "id": "hisan",
    "name": "Muhammed Hisan",
    "father": "groom-father",
    "mother": "groom-mother",
    "spouse": null,
    "familySide": "groom"
  },
  {
    "nickname": null,
    "email": null,
    "phoneNumber": null,
    "familyPhoto": null,
    "occupation": null,
    "hometown": null,
    "currentPlace": null,
    "profileUrl": null,
    "order": null,
    "id": "bride-father",
    "name": "Mr. Mohammed Shafi",
    "father": null,
    "mother": null,
    "spouse": "bride-mother",
    "familySide": "bride"
  },
  {
    "nickname": null,
    "email": null,
    "phoneNumber": null,
    "familyPhoto": null,
    "occupation": null,
    "hometown": null,
    "currentPlace": null,
    "profileUrl": null,
    "order": null,
    "id": "bride-mother",
    "name": "Mrs. Sameera",
    "father": null,
    "mother": null,
    "spouse": "bride-father",
    "familySide": "bride"
  },
  {
    "nickname": null,
    "email": null,
    "phoneNumber": null,
    "familyPhoto": null,
    "occupation": null,
    "hometown": null,
    "currentPlace": null,
    "profileUrl": null,
    "order": null,
    "id": "shahana",
    "name": "Shahana",
    "father": "bride-father",
    "mother": "bride-mother",
    "spouse": null,
    "familySide": "bride"
  }
];

// Helper functions to query family data

// Helper functions to query family data

export const getFamilyMemberById = (id: string): FamilyMember | undefined => {
  return familyMembers.find(member => member.id === id);
};

export const getFamilyMembersByName = (name: string): FamilyMember[] => {
  return familyMembers.filter(member => 
    member.name.toLowerCase().includes(name.toLowerCase())
  );
};

export const getChildren = (parentId: string): FamilyMember[] => {
  return familyMembers.filter(member => 
    member.father === parentId || member.mother === parentId
  );
};

export const getSpouse = (memberId: string): FamilyMember | undefined => {
  const member = getFamilyMemberById(memberId);
  if (!member || !member.spouse) return undefined;
  return getFamilyMemberById(member.spouse);
};

export const getSiblings = (memberId: string): FamilyMember[] => {
  const member = getFamilyMemberById(memberId);
  if (!member) return [];
  
  return familyMembers.filter(m => 
    m.id !== memberId && 
    ((member.father && m.father === member.father) || 
     (member.mother && m.mother === member.mother))
  );
};

export const getParents = (memberId: string): { father?: FamilyMember; mother?: FamilyMember } => {
  const member = getFamilyMemberById(memberId);
  if (!member) return {};
  
  return {
    father: member.father ? getFamilyMemberById(member.father) : undefined,
    mother: member.mother ? getFamilyMemberById(member.mother) : undefined,
  };
};
