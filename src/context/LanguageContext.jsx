import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext(null);

const translations = {
    en: {
        dashboard: 'Dashboard',
        households: 'Households',
        statistics: 'Statistics',
        residence: 'Residence Mgmt',
        settings: 'Settings',
        logout: 'Logout',
        searchPlaceholder: 'Search owners or addresses...',
        addHousehold: '+ Add Household',
        totalHouseholds: 'Total Households',
        totalPopulation: 'Total Population',
        laborForce: 'Labor Force',
        families: 'Families',
        filters: 'Filters',
        viewDetails: 'View Details',
        profession: 'Profession',
        maritalStatus: 'Marital Status',
        ageRange: 'Age Range',
        all: 'All',
        permanent: 'Permanent',
        temporary: 'Temporary',
        absent: 'Absent',
        gender: 'Gender',
        status: 'Status',
        male: 'Male',
        female: 'Female',
        save: 'Save Changes',
        cancel: 'Cancel',
        edit: 'Edit',
        delete: 'Delete',
        confirmDelete: 'Are you sure you want to delete this household?',
        householdDetails: 'Household Details',
        members: 'Members',
        history: 'History',
        contact: 'Contact',
        address: 'Address',
        joinedDate: 'Joined Date',
        role: 'Role',
        wardOfficer: 'Ward Officer'
    },
    vi: {
        dashboard: 'Tổng quan',
        households: 'Hộ dân',
        statistics: 'Thống kê',
        residence: 'Quản lý cư trú',
        settings: 'Cài đặt',
        logout: 'Đăng xuất',
        searchPlaceholder: 'Tìm chủ hộ hoặc địa chỉ...',
        addHousehold: '+ Thêm hộ dân',
        totalHouseholds: 'Tổng số hộ',
        totalPopulation: 'Tổng dân số',
        laborForce: 'Lực lượng lao động',
        families: 'Số gia đình',
        filters: 'Bộ lọc',
        viewDetails: 'Xem chi tiết',
        profession: 'Nghề nghiệp',
        maritalStatus: 'Tình trạng hôn nhân',
        ageRange: 'Độ tuổi',
        all: 'Tất cả',
        permanent: 'Thường trú',
        temporary: 'Tạm trú',
        absent: 'Tạm vắng',
        gender: 'Giới tính',
        status: 'Trạng thái',
        male: 'Nam',
        female: 'Nữ',
        save: 'Lưu thay đổi',
        cancel: 'Hủy',
        edit: 'Sửa',
        delete: 'Xóa',
        confirmDelete: 'Bạn có chắc chắn muốn xóa hộ này không?',
        householdDetails: 'Chi tiết hộ dân',
        members: 'Thành viên',
        history: 'Lịch sử thay đổi',
        contact: 'Liên hệ',
        address: 'Địa chỉ',
        joinedDate: 'Ngày tham gia',
        role: 'Vai trò',
        wardOfficer: 'Cán bộ phường'
    }
};

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('vi'); // Default to Vietnamese

    const t = (key) => {
        return translations[language][key] || key;
    };

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'vi' : 'en');
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t, toggleLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLang = () => useContext(LanguageContext);
