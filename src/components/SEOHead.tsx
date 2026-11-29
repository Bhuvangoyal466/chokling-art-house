import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { blogPostsData } from "@/data/blogData";
import { pageDetails } from "@/utils/seo";

import { headElements } from "@/utils/pageHead";

export default function SEOHead() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";
  const post = blogPostsData.find(story => path === "/blogs/" + story.id);
  return <Helmet>{headElements(pageDetails(path, post))}</Helmet>;
}
