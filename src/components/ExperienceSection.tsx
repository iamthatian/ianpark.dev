import React from "react";
import { Badge } from "@/components/ui/badge";
import MyLink from "@/components/MyLink";

interface Highlight {
	summary: string;
	details: string[];
}

interface Position {
	role: string;
	team: {
		name: string;
		link?: string;
	};
	date: string;
	highlights?: Highlight[];
	techStack?: string[];
	current?: boolean;
}

interface Experience {
	company: string;
	positions: Position[];
}

const ExperienceSection = ({ lang }: { lang: string }) => {
	const currentPositionRef = React.useRef<HTMLDivElement>(null);
	const containerRef = React.useRef<HTMLDivElement>(null);

	const stacks = {
		tacc: [
			"Python",
			"TypeScript",
			"React",
			"PostgreSQL",
			"Redis",
			"Docker",
			"RabbitMQ",
			"Kubernetes",
			"Angular",
			"Django",
			"Flask",
			"GIS",
			"Jenkins",
			"Splunk",
		],
		research: ["Python", "Pandas", "Angular 2+", "numpy", "SQL", "leaflet", "Bokeh"],
	};

	const experience: Experience[] =
		lang === "en"
			? [
        {
          company: "Zium Knowledge Service",
          positions: [
            {
              role: "Full-Stack Engineer",
              team: {
                name: "Naver Financial Paymoney / Naver Financial MyBiz Reporting/ Moabozo",
              },
              date: "Mar 2025 – Present",
              current: true,
              highlights: [
                {
                  summary: "Naver Financial Paymoney Adapter API Backend Development",
                  details: [
                    "Designed and developed a payment adapter API server built with Kotlin (Spring Boot).",
                    "Implemented Kafka-based asynchronous pipelines for external payment integrations, enabling automatic retries and latency mitigation during system failures.",
                    "Deployed and managed infrastructure on Kubernetes and Helm, ensuring scalability and reliability.",
                    "Improved system resilience to external dependency failures using Resilience4j for circuit breaking and retry policies.",
                    "Optimized SQL queries and introduced Redis caching, achieving over 60% reduction in average response time.",
                    "Enhanced operational visibility and stability by visualizing key metrics with Prometheus and Grafana.",
                    "Applied Clean Architecture principles, incorporating JUnit and MockK for robust unit and integration testing.",
                    "Strengthened security through KMS-based key management integrated with Naver’s internal systems.",
                  ],
                },
                {
                  summary: "Naver Financial MyBiz Business Reporting Service (Frontend & Backend Development)",
                  details: [
                    "Developed a financial reporting web application serving hundreds of thousands of business users.",
                    "Designed data visualization UIs using React and Chart.js.",
                    "Implemented high-performance APIs for processing large-scale financial data efficiently.",
                    "Built a frontend CI/CD pipeline with Playwright, Vitest, and Storybook, improving reliability.",
                    "Optimized communication between the Spring Boot backend and the frontend to minimize data response latency and enhance user experience.",
                  ],
                },
                {
                  summary: "Moabojo — Policy Subsidy App (Product Planning, Backend Lead, and Frontend Development)",
                  details: [
                    "Planned, led, and developed both the backend and frontend for Moabojo, a policy subsidy discovery app providing personalized government support recommendations.",
                    "Designed and implemented a hybrid search system combining Elasticsearch (text search) and Qdrant (vector-based personalized recommendations).",
                    "Implemented secure authentication architecture with OAuth2, JWT, and Refresh Token Rotation, supporting multi-device session management.",
                    "Developed a Kafka-based CDC pipeline for real-time embedding generation and indexing.",
                    "Built a Shorts-style recommendation feed with a re-ranking engine based on user impression and interaction logs.",
                    "Architected the Spring Boot backend using Project Loom (JVM 21+) Virtual Threads for high-concurrency performance.",
                    "Set up monitoring and logging pipelines with Prometheus, Grafana, Loki, and Promtail for full observability.",
                    "Migrated core architecture and services to MongoDB, improving scalability and flexibility.",
                    "Developed a GIS visualization dashboard using Mapbox to display regional policy data interactively (frontend).",
                  ],
                },
              ],
            },
          ],
        },
        {
          company: "Republic of Korea Army",
          positions: [
            {
              role: "C4I Communications Operator",
              team: {
                name: "Intelligence Company",
              },
              date: "2023.05–2024.11",
              highlights: [
                {
                  summary: "Military Interpreter Service",
                  details: [
                    "Served as Brigade-level English interpreter during UFS/FS ROK-US Combined Training",
                  ],
                },
                {
                  summary: "Early Promotion",
                  details: [
                    "Received 3-month early promotion for excellence in military life, basic training, and specialized training",
                  ],
                },
                {
                  summary: "Military Awards",
                  details: [
                    "Ranger Excellence Award",
                    "Hoguk Training Award",
                    "Winter Training Award",
                    "Outstanding Soldier Award",
                  ],
                },
              ],
            },
          ],
        },
        {
          company: "Texas Advanced Computing Center",
          positions: [
            {
              role: "Software Engineer",
              team: {
                name: "Web & Mobile Applications",
                // link: "https://tacc.utexas.edu/about/contact/",
              },
              date: "2020.10–2023.04",
              highlights: [
                {
                  summary: "HazMapper · GeoAPI — Research Visualization Platform",
                  details: [
                    "Developed a research platform for processing and visualizing geospatial data related to natural disasters.",
                    "Designed and implemented a PostgreSQL + PostGIS architecture with a caching layer and a RabbitMQ-based event pipeline for real-time data updates.",
                    "Optimized tiling and preprocessing pipelines, reducing large-scale GIS data loading time by approximately 80%.",
                    "LiDAR-Based Data Processing and Visualization",
                    "Processed and visualized LiDAR (LAS/LAZ) datasets, enabling large-scale geospatial data analysis and rendering.",
                    "Deployed a Flask-based API in a Kubernetes environment, and automated CI/CD workflows using Jenkins.",
                    "Monitored logs and performance metrics with Splunk and Grafana to ensure service stability and reliability.",
                    "Collaborated on joint research with faculty from the University of Texas at Austin College of Engineering.",
                  ],
                },
                {
                  summary: "Core Portal / Tapis API Platform Backend Development",
                  details: [
                    "Developed the backend for TACC’s research cloud platform, supporting large-scale academic and scientific workloads.",
                    "Enhanced authentication and session management architecture using OAuth2 and JWT, ensuring reliable operation for thousands of researcher accounts.",
                    "Implemented a RESTful service layer on top of the Java-based Tapis API, enabling HPC job execution, data transfer, and metadata management.",
                    "Designed PostgreSQL and Redis–based session storage and access control logic, improving security and scalability.",
                    "Optimized Jenkins + Docker CI/CD pipelines, reducing deployment time by over 70%.",
                    "Mentored backend engineering interns during TACC’s summer internship program, conducting code reviews and quality assessments.",
                  ],
                },
              ],
              techStack: [...stacks.tacc],
            },
          ],
        },
					{
						company: "Calvin University",
						positions: [
							{
								role: "Research Intern",
								team: {
									name: "Wind Engineering Laboratory",
                link: "https://calvin.edu/people/fred-haan",
              },
              // date: "2019.06–2020.09",
              date: "2019–2020",
              highlights: [
                {
                  summary: "NSF-Funded Research Platform for Natural Disaster Analysis Automation",
                  details: [
                    "Designed and built a research data platform for analyzing and visualizing natural disaster data, including tornado events.",
                    "Automated data preprocessing and analysis workflows using Python (Pandas, NumPy, SQL), saving over 10 hours per week of manual effort.",
                    "Integrated image and time-series data analysis, improving research efficiency and data quality.",
                    "Developed reproducible GIS web applications and dashboards using Leaflet, Bokeh, and Angular 2+ for interactive visualization.",
                  ],
                },
              ],
              techStack: [...stacks.research],
            },
          ],
        },
      ]
      : [
        {
          company: "지음지식서비스",
          positions: [
            {
              role: "풀스택 엔지니어",
              team: {
                name: "Naver Finance Paymoney / Naver Finance MyBiz Reporting / 모아보조",
              },
              date: "2025.3~",
              current: true,
              highlights: [
                {
                  summary: "네이버 파이낸셜: Paymoney 어댑터 API (BE 개발)",
                  details: [
                    "Kotlin(Spring Boot) 기반으로 결제 어댑터 API 서버를 설계 및 개발.",
                    "외부 결제 시스템과의 연동을 Kafka 기반 비동기 파이프라인으로 구성해 장애 시 재처리 및 지연 완화.",
                    "Kubernetes/Helm기반 인프라 구성.",
                    "Resilience4j를 이용한 서킷 브레이커와 재시도 정책으로 외부 의존성 장애에 대한 복원력 확보.",
                    "SQL 튜닝과 Redis 캐시를 통해 평균 응답 속도를 60% 이상 단축.",
                    "Prometheus·Grafana로 주요 지표를 시각화하고 운영 안정성을 개선.",
                    "JUnit/MockK 테스팅 및 아키텍쳐 도입 (Clean Architecture 기반).",
                    "KMS기반 (네이버 내부) 키관리 도입 및 보안 강화.",
                  ],
                },
                {
                  summary: "네이버 파이낸셜: MyBiz 비즈니스 리포팅 서비스 (FE/BE 개발)",
                  details: [
                    "수십만 사업자 사용자를 위한 재무 리포팅 웹 애플리케이션의 프론트엔드·백엔드 개발.",
                    "React·Chart.js 기반의 데이터 시각화 UI를 설계하고 대량 재무 데이터를 효율적으로 처리하는 API를 구현.",
                    "Playwright·Vitest·Storybook 등으로 프론트엔드 CI/CD 파이프라인을 구축해 배포 안정성 확보.",
                    "Spring Boot 기반 백엔드와의 연동 구조를 개선해 데이터 응답 지연을 최소화.",
                  ],
                },
                {
                  summary: "모아보조 — 정책지원금 앱 기획, BE 개발 및 총괄, FE 개발",
                  details: [
                    "Elasticsearch + Qdrant 하이브리드 검색 시스템 설계 및 개발 (텍스트 검색 + 벡터 기반 개인화 추천)",
                    "OAuth2 + JWT + Refresh Token Rotation 구조 구현 (멀티 디바이스 세션 관리)",
                    "임베딩 생성 및 인덱싱을 위한 Kafka 기반 CDC 파이프라인 개발.",
                    "Shorts형 정책 추천 피드 구현 및 노출 로그 기반 재추천 시스템 설계.",
                    "Project Loom (JVM 21+) 기반 Virtual Threads를 사용한 Spring Boot 설계",
                    "Prometheus + Grafana + Loki  + Promtail 기반 모니터링·로깅 파이프라인 구축",
                    "MongoDB로 아키텍쳐 및 서비스 마이그레이션.",
                    "Mapbox기반 GIS 정보 시각화 대쉬보드 구현 (FE)",
                  ],
                },
              ],
            },
          ],
        },
        {
          company: "대한민국 육군 만기전역",
          positions: [
            {
              role: "C4I 운용병",
              team: {
                name: "2기갑여단 정보중대",
              },
								date: "2023.05–2024.11",
								current: false,
								highlights: [
									{
										summary: "통역병 임무수행",
										details: ["UFS/FS 한미연합 훈련 여단대표 영어 통역병으로 2회 파견 근무"],
									},
									{
										summary: "조기진급",
										details: ["병영생활, 병기본, 주특기, 우수하여, 총 3개월 조기진급"],
									},
									{
										summary: "상장",
										details: ["유격왕", "호국훈련 상장", "혹한기 훈련 상장", "우수 용사 상장"],
									},
								],
							},
						],
					},
					{
						company: "Texas Advanced Computing Center",
						positions: [
							{
								role: "소프트웨어 엔지니어",
								team: {
									name: "Web & Mobile Applications Team",
									// link: "https://tacc.utexas.edu/about/contact/",
								},
              date: "2020.10–2023.04",
              highlights: [
                {
                  summary: "HazMapper·GeoAPI 기반 연구 시각화 플랫폼",
                  details: [
                    "자연재해 관련 공간 데이터를 처리 및 시각화하는 연구용 플랫폼 개발.",
                    "PostgreSQL+PostGIS와 캐시 계층을 설계하고 RabbitMQ 이벤트 파이프라인으로 실시간 데이터 반영.",
                    "타일링·전처리 파이프라인을 최적화해 대규모 GIS 데이터 로딩 시간을 약 80% 단축.",
                    "Lidar기반 데이터 (las/laz) 가공 및 시각화",
                    "Flask 기반 API를 Kubernetes 환경에 배포하고 Jenkins로 CI/CD 자동화 구성.",
                    "Splunk·Grafana를 통해 로그·지표를 모니터링하며 서비스 안정성 확보.",
                    "UT 오스틴 공과대학 교수진과 공동 연구 수행.",
                  ],
                },
                {
                  summary: "TACC Core Portal / Tapis API 플랫폼 백엔드 개발",
                  details: [
                    "UT Austin 슈퍼컴퓨팅 센터(TACC)의 연구용 클라우드 플랫폼 백엔드 개발.",
                    "OAuth2·JWT 기반 인증 및 다중 세션 관리 구조를 개선해 수천 명의 연구자 계정을 안정적으로 운영.",
                    "Java Tapis API를 통해 HPC 작업·데이터 전송·메타데이터 관리 기능을 제공하는 RESTful 서비스 계층 구현.",
                    "PostgreSQL·Redis 기반 세션 저장소 및 권한 관리 로직 설계.",
                    "Jenkins·Docker 기반 CI/CD 파이프라인을 최적화해 배포 시간 70% 단축.",
                    "여름 인턴십 프로그램에서 백엔드 인턴 개발자 멘토링 및 코드 리뷰·품질 평가 수행.",
                  ],
                },
              ],
              techStack: [...stacks.tacc],
							},
						],
					},
					{
						company: "Calvin University",
						positions: [
							{
								role: "연구 인턴",
								team: {
									name: "Dr. Fred Haan",
									link: "https://calvin.edu/people/fred-haan",
              },
              // date: "2019.06–2020.09",
              date: "2019–2020",
              highlights: [
                {
                  summary: "자연재해 분석 자동화 연구 플랫폼 개발",
                  details: [
                    "토네이도 등 자연재해 데이터를 분석·시각화하기 위한 연구용 데이터 파이프라인을 설계·구축.",
                    "Python (Pandas, NumPy, SQL) 기반의 데이터 전처리 및 분석 자동화로 주당 10시간 이상 절감.",
                    "이미지·시계열 데이터를 통합 분석해 연구 효율성과 데이터 품질을 개선.",
                    "Leaflet·Bokeh·Angular 2+**를 활용해 재현 가능한 GIS 웹 애플리케이션 및 대시보드 구현.",
                  ],
                },
              ],
              techStack: [...stacks.research],
            },
						],
					},
				];

	return (
		<div className="space-y-12 md:space-y-16">
			<div className="relative" ref={containerRef}>
				{experience.map((company, index) => (
					<div key={index} className="group relative mb-12 last-of-type:mb-4">
						<div className="px-0 pb-1 pt-0">
							<h2 className="font-serif text-base font-semibold text-accent-foreground">
								{company.company}
							</h2>
						</div>

						<div className="space-y-8">
							{company.positions.map((position, posIndex) => (
								<div
									key={posIndex}
									className="relative"
									ref={position.current ? currentPositionRef : null}
									data-current={position.current}
								>
									<div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-4">
										<div className="min-w-0 flex-auto">
											<div>
												<div className="flex flex-row items-center space-x-1">
													<div className="text-sm font-medium text-accent-foreground">
														{position.role}
													</div>
													<div className="bg-background px-0 text-xs text-muted-foreground">
														({position.date})
													</div>
												</div>
												<div className="mt-0 space-y-1">
													<div className="text-muted-foreground">
														{position.team.link ? (
															<MyLink href={position.team.link}>{position.team.name}</MyLink>
														) : (
															<span>{position.team.name}</span>
														)}
													</div>
												</div>
											</div>

											<div className="mt-4 space-y-4">
												{position.techStack && (
													<div className="flex flex-wrap gap-2">
														{position.techStack.map((tech, techIndex) => (
															<Badge
																key={techIndex}
																variant="secondary"
																className="border-0 text-xs"
															>
																{tech}
															</Badge>
														))}
													</div>
												)}

												<ul className="space-y-4 md:pr-4">
													{position.highlights &&
														position.highlights.length > 0 &&
														position.highlights.map((highlight, highlightIndex) => (
															<li key={highlightIndex} className="space-y-2">
																<div className="flex items-start gap-x-2">
																	<span className="font-normal text-accent-foreground">
																		{highlight.summary}
																	</span>
																</div>
																<ul className="ml-0 space-y-1">
																	{highlight.details.map((detail, detailIndex) => (
																		<li key={detailIndex} className="flex items-start gap-x-2 pl-0">
																			<span className="mt-2 h-1 w-1 flex-none rounded-full bg-ring" />
																			<span className="text-pretty">{detail}</span>
																		</li>
																	))}
																</ul>
															</li>
														))}
												</ul>
											</div>
										</div>
									</div>
								</div>
							))}
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default ExperienceSection;
