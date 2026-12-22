import type {MetadataRoute} from "next";
import {business} from "../lib/business";
export default function sitemap():MetadataRoute.Sitemap{return business.ready?["/","/privacy-policy","/terms"].map(path=>({url:new URL(path,business.url).href})):[]}
