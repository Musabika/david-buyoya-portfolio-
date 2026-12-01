// David Buyoya - Personal Portfolio Structured Data
const SITE_DATA = {
  author: {
    name: "David Buyoya",
    title: "UR-CoEB Research Fellow & Biodiversity Specialist",
    institution: "Centre of Excellence in Biodiversity and Natural Resource Management (CoEB), University of Rwanda",
    location: "Kigali / Huye, Rwanda",
    phone: "+250 782 079 199",
    email: "davidbuyoya@gmail.com",
    languages: "English (Proficient: Writing, Oral, Reading, Speaking), Kinyarwanda (Native)",
    intro: "MSc Candidate in Biodiversity Conservation & Natural Resources Management and UR-CoEB Research Fellow dedicated to ecological monitoring, ant and terrestrial arthropod taxonomy, landscape integrity assessments, and ecosystem restoration across Rwanda and the Albertine Rift."
  },

  heroSlides: [
    {
      title: "Mukura Forest & Biosphere Reserve",
      subtitle: "Western Rwanda &bull; UNESCO Biodiversity Assessment",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1600&q=85",
      thumb: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=200&q=80",
      description: "Biodiversity and water quality monitoring within Mukura Forest Biosphere Reserve, published in RJESTE."
    },
    {
      title: "Formicidae &bull; Ant Taxonomy",
      subtitle: "Royal Belgian Institute of Natural Sciences / GTI Training",
      image: "https://images.unsplash.com/photo-1598454444233-9dc334394ed3?auto=format&fit=crop&w=1600&q=85",
      thumb: "https://images.unsplash.com/photo-1598454444233-9dc334394ed3?auto=format&fit=crop&w=200&q=80",
      description: "Morphological identification, specimen mounting, and taxonomic keys for African ant subfamilies and genera."
    },
    {
      title: "Terrestrial Arthropod Bio-indicators",
      subtitle: "IUCN TREPA Annual Landscape Integrity Assessment",
      image: "https://images.unsplash.com/photo-1550974187-234b0a430638?auto=format&fit=crop&w=1600&q=85",
      thumb: "https://images.unsplash.com/photo-1550974187-234b0a430638?auto=format&fit=crop&w=200&q=80",
      description: "Leading terrestrial arthropod taxon sampling to gauge habitat degradation and restored landscape health."
    },
    {
      title: "Curculionoidea &bull; Weevil Biodiversity",
      subtitle: "International Online Weevil Workers Meeting",
      image: "https://images.unsplash.com/photo-1583301286816-f4f05e1e8b25?auto=format&fit=crop&w=1600&q=85",
      thumb: "https://images.unsplash.com/photo-1583301286816-f4f05e1e8b25?auto=format&fit=crop&w=200&q=80",
      description: "Systematics, trophic interactions, and agro-ecological impacts of Coleoptera: Curculionidae."
    },
    {
      title: "Bioacoustics & Avian Song Recording",
      subtitle: "Acoustic Library for Under-Recorded Albertine Rift Species",
      image: "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=1600&q=85",
      thumb: "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=200&q=80",
      description: "Directional sound recording capturing bird songs and alarm calls across Eastern and Western Rwandan forests."
    },
    {
      title: "GIS & Spatial Conservation Mapping",
      subtitle: "RCMRD Certified &bull; ArcGIS & Google Earth Pro",
      image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1600&q=85",
      thumb: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=200&q=80",
      description: "Geographic tracking of remnant forest fragments, protected corridors, and reforestation zones."
    }
  ],

  experiences: [
    {
      period: "2024 – Present",
      role: "UR-CoEB Research Fellow",
      institution: "Centre of Excellence in Biodiversity and Natural Resource Management (CoEB)",
      location: "University of Rwanda, CST Campus, Kigali / Huye",
      description: "Leading both quantitative and qualitative field surveys. Core responsibilities encompass field ecological sampling, biological data analysis, taxonomic classification, natural history specimen mounting, collection preservation, and museum digitization."
    },
    {
      period: "January 15 – February 1, 2026",
      role: "Field Biodiversity Researcher & Taxonomist",
      institution: "Collaborative Research between CoEB and Rwanda Forestry Authority (RFA)",
      location: "Eastern & Western Provinces, Rwanda",
      description: "Conducted comprehensive biodiversity inventories of critical remnant forest fragments, cataloging flora, terrestrial macro-invertebrates, and ecological habitat pressures."
    },
    {
      period: "November 2025 – December 2025",
      role: "Field Project Assistant",
      institution: "MuLaKiLa Project &bull; ARCOS-Network (Albertine Rift Conservation Society)",
      location: "Rwanda",
      description: "Supervised and coordinated native tree planting initiatives, community engagement, and nursery logistics under the MuLaKiLa ecosystem restoration initiative."
    },
    {
      period: "September 2025 – November 2025",
      role: "Team Leader: Terrestrial Arthropods Taxon",
      institution: "TREPA Project &bull; Funded by IUCN Rwanda",
      location: "Eastern Province, Rwanda",
      description: "Served as taxon leader for terrestrial arthropods during the Annual Landscape Integrity Assessment. Designed pitfall and sweep-net sampling grids, identified bio-indicator taxa, and evaluated ecological integrity across restoration sites."
    },
    {
      period: "June 2025 – July 2025",
      role: "Research Specialist",
      institution: "Social-Ecological Systems Approach Project",
      location: "Rural Rwanda &bull; East Africa",
      description: "Applied interdisciplinary social-ecological methodologies combining household socio-economic surveys with environmental indicators to guide sustainable ecosystem restoration in rural communities."
    },
    {
      period: "December 2024",
      role: "Biodiversity & Water Quality Assessor",
      institution: "UNESCO Funded Assessment Project",
      location: "Mukura Forest & Biosphere Reserve, Western Rwanda",
      description: "Conducted rigorous ecological and limnological surveys assessing biodiversity health and water quality parameters in Mukura Biosphere Reserve. Co-authored peer-reviewed research published in RJESTE."
    },
    {
      period: "June 2024 – July 2024",
      role: "Field & Laboratory Biologist",
      institution: "MuLaKiLa Biodiversity Baseline Assessment &bull; ARCOS-Network",
      location: "Rwanda",
      description: "Executed standardized baseline biological field sampling and laboratory specimen processing, specimen drying, pinning, and taxonomy for regional biodiversity benchmarking."
    },
    {
      period: "April 2024 – December 2024",
      role: "Laboratory Research Assistant",
      institution: "UPSCALE Project &bull; Sustainable Agricultural Intensification in East Africa",
      location: "University of Rwanda &bull; Regional Partner Labs",
      description: "Conducted laboratory entomological analyses evaluating the upscaling benefits of push-pull technology in managing crop stemborers and fall armyworm for smallholder agro-ecosystems."
    },
    {
      period: "October 2023 – December 2023",
      role: "Community Conservation Assistant",
      institution: "Community-Based Biodiversity Conservation Initiative",
      location: "Eastern Province, Rwanda",
      description: "Implemented climate change vulnerability reduction programs through community-driven native reforestation, participatory biodiversity monitoring, and agro-ecological conservation."
    },
    {
      period: "October 2023",
      role: "Taxonomic Trainee & Field Taxonomist",
      institution: "Belgian National Focal Point to the Global Taxonomy Initiative (GTI) & Royal Belgian Institute of Natural Sciences, Brussels",
      location: "Rwanda &bull; Belgian Development Cooperation Framework",
      description: "Completed intensive specialized taxonomic training in ant (Formicidae) systematics, dichotomous keys, micro-dissection, specimen photography, and curated reference collections."
    }
  ],

  education: [
    {
      period: "2024 – 2026",
      degree: "Master of Science (M.Sc.) in Biodiversity Conservation and Natural Resources Management",
      institution: "University of Rwanda, College of Science and Technology (CST)",
      status: "Ongoing Candidate",
      highlights: [
        "Advanced training in conservation genetics, population ecology, environmental policy, and landscape modeling",
        "Master's thesis research focused on Albertine Rift biodiversity, ecosystem integrity, and arthropod monitoring",
        "Active UR-CoEB Research Fellow integrating academic research with national conservation policy"
      ]
    },
    {
      period: "2019 – 2023",
      degree: "Bachelor of Science (B.Sc.) in Biology (Option: Zoology and Conservation)",
      institution: "University of Rwanda, College of Science and Technology",
      status: "Graduated with Distinction",
      highlights: [
        "Elected Department Class Representative for the Biology Department (2019–2023)",
        "Specialized in vertebrate and invertebrate zoology, animal physiology, entomology, and field ecology",
        "Conducted extensive academic field expeditions across Rwandan protected areas and national parks"
      ]
    }
  ],

  publications: [
    {
      year: "2024",
      journal: "Rwanda Journal of Engineering, Science, Technology and Environment (RJESTE)",
      title: "Assessment of Biodiversity and Water Quality of Mukura Forest and Biosphere Reserve, Western Rwanda",
      authors: "David Buyoya, et al. (Collaborative CoEB Assessment Team)",
      doi: "https://dx.doi.org/10.4314/rjeste.v7i2.7",
      sponsor: "Funded by UNESCO Biosphere Reserve Initiative",
      tag: "Peer-Reviewed Article"
    }
  ],

  skills: [
    {
      category: "Ecological & Field Surveying",
      icon: "🧭",
      items: [
        "Quantitative & Qualitative ecological sampling",
        "Terrestrial arthropod sampling (Pitfall traps, sweep nets, Malaise, light traps)",
        "Forest biodiversity inventories & vegetation transects",
        "Landscape Integrity Assessments (IUCN framework)",
        "Bioacoustics & directional bird sound recording"
      ]
    },
    {
      category: "Laboratory & Museum Taxonomy",
      icon: "🔬",
      items: [
        "Ant taxonomy (Formicidae identification to subfamily & genus)",
        "Coleoptera & Weevil (Curculionidae) specimen sorting",
        "Specimen mounting, micro-pinning, point-mounting & labeling",
        "Collection preservation, spirit collections & museum curation",
        "Specimen database digitization & photographic documentation"
      ]
    },
    {
      category: "Data Analysis & Statistics",
      icon: "📊",
      items: [
        "Statistical computing & ecological modeling in R-software",
        "Parametric & non-parametric statistical analysis in IBM SPSS",
        "Diversity indices calculation (Shannon-Wiener, Simpson, rarefaction curves)",
        "Social-ecological survey data processing & interpretation"
      ]
    },
    {
      category: "GIS & Spatial Mapping",
      icon: "🗺️",
      items: [
        "Spatial conservation mapping in ArcGIS Desktop & Pro",
        "Satellite image inspection & GPS tracking using Google Earth Pro",
        "Protected area boundary & habitat fragmentation mapping",
        "Certified in Conservation Mapping by RCMRD"
      ]
    },
    {
      category: "Environmental Management",
      icon: "🌱",
      items: [
        "Ecosystem restoration & native tree reforestation planning",
        "Community-based conservation & climate adaptation strategies",
        "Integrated Pest Management (Push-pull technology / UPSCALE)",
        "Water quality parameters & aquatic bio-indicator monitoring"
      ]
    },
    {
      category: "Leadership & Languages",
      icon: "🗣️",
      items: [
        "Working proficiency in English (oral, reading, writing, and presentation)",
        "Native speaker in Kinyarwanda",
        "Proven team leader (IUCN TREPA terrestrial arthropods taxon)",
        "Elected University of Rwanda Biology Department Class Representative (4 years)"
      ]
    }
  ],

  trainings: [
    {
      period: "8 – 11 July 2025",
      title: "Training on Qualitative Research Methods",
      facilitator: "Dr. Lisa Dale (Columbia University, USA)",
      institution: "Hosted at CoEB, University of Rwanda",
      desc: "Methodologies for social-ecological field inquiry, stakeholder interviews, participatory appraisal, and community conservation integration."
    },
    {
      period: "19 – 24 May 2025",
      title: "Training on Quantitative Data Analysis using SPSS Software",
      facilitator: "Mr. Venuste Ntakirutimana",
      institution: "CoEB-UR CST, Kigali, Rwanda",
      desc: "Advanced statistical modeling, hypothesis testing, ANOVA, multivariate regression, and graphical data synthesis for ecological datasets."
    },
    {
      period: "11 August – 5 September 2025",
      title: "Certificate on Application of GIS in Conservation Mapping",
      facilitator: "Regional Centre for Mapping of Resources for Development (RCMRD)",
      institution: "RCMRD International Online Program",
      desc: "Professional certificate covering coordinate systems, spatial georeferencing, land-cover classification, buffer analysis, and habitat connectivity mapping."
    },
    {
      period: "25 October 2024",
      title: "Certificate: International Online Weevil Workers Meeting",
      facilitator: "International Weevil Workers Consortium",
      institution: "Global Virtual Symposium",
      desc: "Global meeting on Curculionoidea systematics, biology, host-plant interactions, and agricultural biocontrol."
    },
    {
      period: "November 2023",
      title: "Certificate of Ants Taxonomic Course & Capacity Building",
      facilitator: "Belgian National Focal Point to the Global Taxonomy Initiative (GTI) & Royal Belgian Institute of Natural Sciences",
      institution: "Belgian Development Cooperation, Brussels / Rwanda",
      desc: "Comprehensive hands-on taxonomy course covering myrmecology, dichotomous identification keys, mounting, and biodiversity inventorying."
    },
    {
      period: "10 July 2023",
      title: "Bioacoustics & Bird Sound Recording Training",
      facilitator: "Avian Biodiversity Monitoring Initiative",
      institution: "Albertine Rift Regional Survey",
      desc: "Field audio recording techniques targeting under-recorded avian species songs and diagnostic behavioral calls to build digital sound archives."
    },
    {
      period: "2023",
      title: "Statistical Data Analysis & Computation using R-Software",
      facilitator: "Biometrics & Statistical Training Program",
      institution: "University of Rwanda",
      desc: "Scripting in R, ggplot2 ecological visualization, diversity analytics, and biological data curation."
    },
    {
      period: "2019 – 2023",
      title: "Certificate of Leadership: Biology Department Class Representative",
      facilitator: "Department of Biology & Student Union",
      institution: "University of Rwanda",
      desc: "Recognized for four consecutive years of outstanding student leadership, academic coordination, and faculty liaison."
    }
  ],

  arkTaxa: [
    {
      name: "Formicidae (Ants)",
      common: "Ecosystem Engineers & Soil Aerators",
      icon: "🐜",
      desc: "Specialized training through Belgian GTI / Royal Belgian Institute of Natural Sciences. Studying diversity, foraging, and forest soil health."
    },
    {
      name: "Curculionoidea (Weevils)",
      common: "Herbivorous & Bio-control Taxa",
      icon: "🪲",
      desc: "Active participant in International Weevil Workers consortium, examining phytophagous beetles in native forests and agricultural plots."
    },
    {
      name: "Terrestrial Arthropods",
      common: "TREPA Landscape Integrity Taxa",
      icon: "🦗",
      desc: "Leading taxonomic sampling of bio-indicator invertebrates for IUCN Rwanda landscape integrity assessments."
    },
    {
      name: "Avian Fauna & Bioacoustics",
      common: "Albertine Rift Acoustic Archive",
      icon: "🦅",
      desc: "Audio sound recording capturing vocalizations of under-recorded bird species to monitor habitat fragmentation and canopy health."
    },
    {
      name: "Remnant Forest Flora & Habitat",
      common: "Eastern & Western Provinces",
      icon: "🌿",
      desc: "Botanical and habitat baseline monitoring collaborative with Rwanda Forestry Authority (RFA) and ARCOS Network."
    },
    {
      name: "Aquatic Bio-indicators",
      common: "Mukura Biosphere Water Quality",
      icon: "💧",
      desc: "Limnological and macro-invertebrate indices assessing highland water catchment purity and watershed integrity."
    }
  ]
};
