import { Darkmode } from "@/components/darkmode/darkmode"
import { ThemeProvider } from "@/components/darkmode/theme-provider"
import NavbarWrapper from "@/components/nav/NavbarWrapper"

const Providers = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
            >
                <NavbarWrapper />

                    {children}

                <Darkmode />
            </ThemeProvider>
        </>
    )
}
export default Providers