import UserSidebar from "../components/user/UserSidebar";

function UserLayout({ children }) {

    return (

        <div className="flex min-h-screen bg-gray-100">

            <UserSidebar />

            <div className="flex-1 p-8">

                {children}

            </div>

        </div>

    );

}

export default UserLayout;