"use client"
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ChevronUpIcon, ChevronUpIconHandle } from "../ui/ChevronUpIcon";

export default function LinkButton({ className }: { className: string }) {
    const chevronRef = useRef<ChevronUpIconHandle>(null);

    return (
        <>
            <Button
                asChild
                className={`${className} group`}
                onMouseEnter={() => chevronRef.current?.startAnimation()}
                onMouseLeave={() => chevronRef.current?.stopAnimation()}
            >
                <Link href={"/ai"} className="flex justify-center items-center">
                    <ChevronUpIcon ref={chevronRef} />
                    <span className="-ml-1" >เริ่มทดสอบ</span>
                </Link>
            </Button>
        </>
    );
}
