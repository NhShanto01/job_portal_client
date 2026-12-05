// recruiter accounts from before approvals existed carry no mark and stay allowed
export const waitingApproval = (user) =>
    user?.role === 'Recruiter' && !!user.profile?.approval && user.profile.approval !== 'approved';
