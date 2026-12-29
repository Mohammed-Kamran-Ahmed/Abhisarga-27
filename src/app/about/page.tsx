import { redirect } from "next/navigation";

/*
  About now lives on the home page (the #about section, just below the hero).
  This keeps old /about links working.
*/

export default function AboutPage() {
  redirect("/#about");
}
