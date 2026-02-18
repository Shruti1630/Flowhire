import React from "react";
import Clients from "../../components/HomeComponents/Clients/Clients";
import Hero from "../../components/HomeComponents/Hero/Hero";
import Slides from "../../components/Slides/Slides";
import SingleCard from "../../components/HomeComponents/Services/SingleCard/SingleCard";
import Features from "../../components/HomeComponents/Features/Features";
import { projectsCards, testimonyData } from "../../data/data";
import Marketplace from "../../components/HomeComponents/Marketplace/Marketplace";
import Business from "../../components/HomeComponents/Business/Business";
import Testimony from "../../components/HomeComponents/Testimony/Testimony";
import Projects from "../../components/HomeComponents/Projects/Projects";
import { useQuery } from "@tanstack/react-query";
import { Axios } from "../../config";
import requests from "../../libs/request";
import loader from "../../assets/icons/loader.svg";

const Homepage = () => {
  const { isLoading, error, data } = useQuery({
    queryKey: ["gigs"],
    queryFn: () => Axios.get(requests.gigs).then((res) => res.data),
  });

  return (
    <main className="bg-gray-50">

      <Hero />
      <Clients />

      {isLoading ? (
        <div className="flex justify-center py-10">
          <img src={loader} className="w-[40px]" />
        </div>
      ) : error ? (
        <p className="text-center text-red-400">
          Failed to load services.
        </p>
      ) : (
        <Slides
          rowId="1"
          distance={500}
          text="Trending services on FlowHire"
        >
          {data?.map((item) => (
            <SingleCard key={item._id} item={item} />
          ))}
        </Slides>
      )}

      <Features />
      <Marketplace />
      <Business />

      <Slides rowId="2" distance={1000}>
        {testimonyData.map((item, i) => (
          <Testimony item={item} key={i} />
        ))}
      </Slides>

      <Slides
        rowId="3"
        distance={500}
        text="Discover projects created by FlowHire experts"
      >
        {projectsCards.map((item, i) => (
          <Projects item={item} key={i} />
        ))}
      </Slides>
    </main>
  );
};

export default Homepage;
