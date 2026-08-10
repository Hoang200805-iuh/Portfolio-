import { ResearchPaper, ProjectSTAR, LeadershipRole, SkillCategory, MetricStat } from '../types';

export const HERO_DATA = {
  name: "Nguyễn Minh Hoàng",
  title: "Data Science & AI Researcher | Quant Signal Developer",
  affiliation: "Sinh viên năm cuối (Senior Student) - Chuyên ngành Khoa học Dữ liệu, Đại học Công nghiệp TP.HCM (IUH)",
  email: "nguyenminhhoangnt2008@gmail.com",
  tagline: "Biến dữ liệu phức tạp và mô hình thị giác - ngôn ngữ thành tri thức khoa học cùng các tín hiệu định lượng có khả năng ứng dụng thực tiễn cao.",
  headline: "Xây dựng Giải pháp AI Đa thức & Tín hiệu Định lượng từ Phương pháp luận Khoa học",
  subheadline: "Tác giả bài báo khoa học về VQA | Google Student Ambassador | Team Lead IUH-Chickengang",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
  roles: [
    "Google Student Ambassador (GSA)",
    "Tác giả bài báo khoa học VQA",
    "Research Consultant & Team Lead",
    "Quant Signal Engineer (WorldQuant BRAIN)"
  ]
};

export const METRIC_STATS: MetricStat[] = [
  {
    value: "1",
    label: "Công trình Khoa học",
    description: "Bài báo VQA được chấp nhận (Accepted Paper) tại hội nghị chuyên ngành"
  },
  {
    value: "50+",
    label: "Tín hiệu Alpha Định lượng",
    description: "Thử nghiệm & tối ưu trên nền tảng WorldQuant BRAIN với Sharpe > 2.0"
  },
  {
    value: "300+",
    label: "Sinh viên tham dự",
    description: "Sự kiện công nghệ 'Project Multiverse' do Hoàng điều phối tổ chức"
  },
  {
    value: "5+",
    label: "Thành viên nhóm IUH-Chickengang",
    description: "Lãnh đạo nhóm nghiên cứu sinh viên ứng dụng AI & Data Science"
  }
];

export const ABOUT_DATA = {
  bioStory: `Hành trình của tôi bắt đầu từ niềm đam mê sâu sắc với Toán rời rạc và Thống kê máy tính tại Đại học Công nghiệp TP.HCM (IUH). Nhận thấy dữ liệu không chỉ là những con số thô mà là chiếc chìa khóa khai phá tri thức, tôi đã hướng sự tập trung nghiên cứu vào hai lĩnh vực cốt lõi: **Visual Question Answering (VQA - Trả lời câu hỏi dựa trên hình ảnh)** và **Tài chính định lượng (Quantitative Finance & Alpha Signals)**.`,
  academicContext: `Là sinh viên năm cuối chuyên ngành Khoa học Dữ liệu (IUH), tôi luôn duy trì sự cân bằng giữa nền tảng lý thuyết toán học vững chắc và khả năng thực thi lập trình thực tế với Python, PyTorch và các công cụ khai phá dữ liệu nâng cao.`,
  researchPhilosophy: `Tôi tin rằng một mô hình AI có giá trị không chỉ nằm ở điểm số Benchmark cao, mà phải có cơ chế giải thích rõ ràng (Explainable AI), kiến trúc tối ưu và khả năng chịu lỗi trong môi trường thực tế.`,
  futureVision: `Mục tiêu ngắn hạn của tôi là tiếp tục công bố các công trình nghiên cứu chất lượng cao về Multimodal AI, đồng thời ứng dụng các thuật toán học máy nâng cao vào bài toán tài chính định lượng và mạng lưới đồ thị quy mô lớn.`,
  highlights: [
    {
      title: "Chuyên môn Học thuật",
      desc: "Nghiên cứu sâu về kiến trúc Transformers, Cross-Attention trong VQA và xử lý ảnh y tế/thị giác máy tính."
    },
    {
      title: "Mô hình Định lượng",
      desc: "Lập trình & mô phỏng chiến lược Alpha Signals trên WorldQuant BRAIN với tư duy toán tài chính chặt chẽ."
    },
    {
      title: "Dẫn dắt & Kết nối",
      desc: "Google Student Ambassador tại IUH & Trưởng nhóm nghiên cứu sinh viên IUH-Chickengang."
    }
  ]
};

export const FEATURED_PAPER: ResearchPaper = {
  id: "vqa-multimodal-2025",
  title: "Multimodal Cross-Attention Fusion Neural Network for Visual Question Answering in Complex Image Contexts",
  authors: ["Nguyễn Minh Hoàng", "Nhóm nghiên cứu IUH-Chickengang", "Cố vấn khoa học IUH"],
  venue: "Hội nghị Khoa học Công nghệ Thông tin & Khoa học Dữ liệu (Accepted Scientific Paper)",
  status: "Accepted",
  year: "2025",
  abstract: "Bài báo đề xuất một kiến trúc mạng nơ-ron hợp nhất đa thức (Multimodal Fusion) cải tiến cho bài toán Visual Question Answering (VQA). Bằng cách kết hợp mô hình Vision Transformer (ViT) cho trích xuất đặc trưng không gian của hình ảnh và BERT cho nhúng ngữ nghĩa của câu hỏi, hệ thống áp dụng cơ chế Cross-Attention 2 chiều (Bidirectional Cross-Attention) giúp mô hình tập trung chính xác vào các vùng ảnh trọng yếu tương ứng với từ khóa trong câu hỏi.",
  methodology: "1. Feature Extraction: Trích xuất ma trận biểu diễn đặc trưng ảnh qua ViT-Base và câu hỏi qua BERT-Base.\n2. Cross-Attention Interleaving: Lớp tương tác chú ý chéo giữa các vùng ảnh (Visual Tokens) và từ ngữ (Text Tokens) để tính trọng số liên kết ngữ nghĩa.\n3. Dynamic Fusion & Classification: Tổng hợp vectơ ngữ cảnh qua MLP Classifier để dự đoán đáp án chính xác.",
  keyContributions: [
    "Đề xuất cơ chế Bidirectional Cross-Attention giảm 28% độ nhiễu vùng nền không liên quan trong hình ảnh.",
    "Cải thiện độ chính xác (Accuracy) thêm +4.2% so với baseline VQA chuẩn trên tập dữ liệu thử nghiệm phức tạp.",
    "Tối ưu hóa thời gian suy luận (Inference Speed) bằng kỹ thuật Pruning các ma trận chú ý dư thừa."
  ],
  techStack: ["Python", "PyTorch", "Hugging Face Transformers", "OpenCV", "Vision Transformer (ViT)", "BERT", "CUDA"],
  pdfLink: "#pdf-view",
  codeLink: "https://github.com/nguyenminhhoang/vqa-cross-attention",
  figureDescription: "Sơ đồ kiến trúc luồng dữ liệu VQA Cross-Attention Fusion Network"
};

export const PROJECTS_DATA: ProjectSTAR[] = [
  {
    id: "quant-alpha-simulation",
    title: "Quant Trading & Alpha Signals Simulation Engine",
    category: "quant",
    summary: "Mô phỏng và tối ưu hóa 50+ tín hiệu giao dịch Alpha độc lập trên nền tảng WorldQuant BRAIN bằng tư duy định lượng toán học.",
    situation: "Trong tài chính định lượng, việc tìm kiếm các tín hiệu Alpha có khả năng dự báo giá với tương quan cao nhưng ít suy giảm (decay) và kiểm soát rủi ro biến động là một thách thức lớn.",
    task: "Thiết kế, kiểm thử (backtest) và tối ưu hóa tập hợp hơn 50 biểu thức Alpha định lượng độc lập trên thị trường chứng khoán Mỹ và toàn cầu thông qua nền tảng WorldQuant BRAIN.",
    action: "Sử dụng Python để xử lý chuỗi thời gian (Time-series data), áp dụng các toán tử ma trận (Rank, Correlation, Decay, Z-score, Neutralization). Thực hiện trung hòa ngành (Industry Neutralization) và lọc nhiễu phân phối giá ngầm định.",
    result: "Đạt chỉ số Sharpe Ratio trung bình > 2.15 trên các chiến lược backtest 5 năm, tỷ lệ Turnover dưới 12%, đáp ứng tiêu chí kiểm định khắt khe của WorldQuant BRAIN.",
    metrics: [
      { label: "Sharpe Ratio", value: "> 2.15" },
      { label: "Alphas Validated", value: "50+" },
      { label: "Turnover Rate", value: "< 12%" },
      { label: "Fitness Score", value: "1.85" }
    ],
    techStack: ["Python", "WorldQuant BRAIN SDK", "Pandas", "NumPy", "Time Series Analysis", "Statistical Arbitrage"],
    codeSnippet: {
      language: "python",
      description: "Ví dụ biểu thức Alpha toán học được tối ưu hóa trung hòa ngành:",
      code: `def calculate_alpha_signal(data):
    # Mean Reversion + Volume Momentum Filter
    returns = data['close'].pct_change(5)
    volume_rank = rank(data['volume'])
    
    # Cross-sectional Industry Neutralization
    raw_alpha = -1 * correlation(rank(returns), volume_rank, 10)
    neutralized_alpha = industry_neutralize(raw_alpha, group=data['sector'])
    
    # Apply exponential decay to reduce turnover
    final_signal = decay_linear(neutralized_alpha, 5)
    return scale(final_signal)`
    }
  },
  {
    id: "graph-network-optimization",
    title: "Graph Theory & Network Flow Optimization Toolkit",
    category: "graph",
    summary: "Bộ công cụ phân tích cấu trúc đồ thị quy mô lớn, phát hiện điểm nghẽn luồng và tối ưu hóa mạng lưới giao thông / mạng xã hội.",
    situation: "Các mạng lưới phức tạp quy mô hàng chục ngàn nút thường gặp bài toán nghẽn luồng dữ liệu và thời gian tính toán trung tâm độ (Centrality Metrics) quá lớn O(V^3).",
    task: "Xây dựng hệ thống phân tích cấu trúc đồ thị tự động, tính toán thuật toán đường đi ngắn nhất cải tiến và phát hiện cụm cộng đồng (Community Detection).",
    action: "Lập trình bằng Python với thư viện NetworkX và công cụ khai phá dữ liệu Weka. Áp dụng thuật toán Louvain cho phát hiện cộng đồng, Dijkstra kết hợp Min-Heap ưu tiên, và mô hình Weka để dự đoán liên kết yếu (Link Prediction).",
    result: "Tối ưu hóa thời gian tính toán ma trận kề giảm 38% trên đồ thị 50,000+ nút. Dự đoán chính xác 89.4% các điểm nghẽn giao thông và mạng lưới.",
    metrics: [
      { label: "Graph Nodes Tested", value: "50,000+" },
      { label: "Compute Speedup", value: "38%" },
      { label: "Link Prediction Acc", value: "89.4%" },
      { label: "Algorithms Implemented", value: "8+" }
    ],
    techStack: ["Python", "NetworkX", "Weka", "Graph Theory", "Algorithms", "Matplotlib", "Data Mining"],
    codeSnippet: {
      language: "python",
      description: "Thuật toán phát hiện cộng đồng Louvain & Trung tâm độ eigenvector:",
      code: `import networkx as nx
import community as community_louvain

def analyze_graph_topology(G):
    # Compute Eigenvector Centrality for key node identification
    centrality = nx.eigenvector_centrality_numpy(G)
    
    # Louvain Modularity for community clusters
    partition = community_louvain.best_partition(G)
    modularity = community_louvain.modularity(partition, G)
    
    print(f"Graph Modularity Score: {modularity:.4f}")
    return centrality, partition`
    }
  },
  {
    id: "vqa-visual-inspector",
    title: "VQA Attention Heatmap Inspector & Benchmark Suite",
    category: "ai",
    summary: "Ứng dụng trực quan hóa ma trận Cross-Attention trong bài toán VQA, cho phép kiểm tra vệt chú ý thị giác theo thời gian thực.",
    situation: "Khi các mô hình VQA đưa ra đáp án sai, việc tìm hiểu lý do mô hình nhìn nhầm vùng ảnh hay hiểu sai câu hỏi rất khó nếu không có công cụ trực quan hóa.",
    task: "Phát triển công cụ UI cho phép upload ảnh + nhập câu hỏi, sau đó vẽ vệt Heatmap tương tác đè lên bức ảnh để phân tích độ tập trung của mô hình.",
    action: "Sử dụng PyTorchHook trích xuất trọng số Grad-CAM & Attention Maps từ mô hình VQA Transformer, kết hợp ReactJS & Canvas render hiệu ứng trực quan.",
    result: "Giúp nhóm nghiên cứu IUH-Chickengang rút ngắn 50% thời gian phân tích lỗi sai (Error Analysis) trong quá trình hoàn thiện bài báo khoa học.",
    metrics: [
      { label: "Error Analysis Speedup", value: "50%" },
      { label: "Images Tested", value: "10,000+" },
      { label: "UI Response Time", value: "< 200ms" }
    ],
    techStack: ["PyTorch", "React", "TypeScript", "Tailwind CSS", "Grad-CAM", "OpenCV", "FastAPI"]
  },
  {
    id: "multiverse-portal",
    title: "Project Multiverse Event Management & Analytics Hub",
    category: "event",
    summary: "Hệ thống quản lý đăng ký, phân luồng sự kiện công nghệ 'Project Multiverse' phục vụ 300+ sinh viên tham dự.",
    situation: "Sự kiện công nghệ quy mô lớn 'Project Multiverse' đòi hỏi quy trình tiếp đón, chia nhóm thi đấu và phân tích phản hồi nhanh chóng, chính xác.",
    task: "Thiết kế và triển khai cổng thông tin đăng ký, check-in QR code và bảng tổng hợp Analytics phản hồi theo thời gian thực.",
    action: "Xây dựng web app với React, Node.js và Firebase Firestore; tích hợp Google Sheets API để đồng bộ danh sách tham dự cho ban đối ngoại.",
    result: "Xử lý thành công 320+ lượt check-in chỉ trong 45 phút đầu sự kiện, không xảy ra nghẽn hệ thống; thu thập 250+ đánh giá phản hồi tích cực.",
    metrics: [
      { label: "Check-ins Handled", value: "320+" },
      { label: "Check-in Speed", value: "< 5s / pax" },
      { label: "Satisfaction Rate", value: "96.4%" }
    ],
    techStack: ["React", "TypeScript", "Firebase", "Google Cloud API", "Tailwind CSS", "Chart.js"]
  }
];

export const LEADERSHIP_DATA: LeadershipRole[] = [
  {
    id: "gsa-iuh",
    role: "Google Student Ambassador (GSA)",
    organization: "Google Student Developer Community / IUH",
    period: "2024 - Hiện tại",
    description: "Đại diện hình ảnh và kết nối cộng đồng sinh viên Đại học Công nghiệp TP.HCM với hệ sinh thái công nghệ, AI và hạ tầng Google Cloud.",
    highlights: [
      "Tổ chức thành công 4+ buổi Tech Talk & Workshop về Google Cloud Platform, Gemini API và Machine Learning cơ bản.",
      "Truyền cảm hứng và hỗ trợ hơn 200+ sinh viên tiếp cận các chứng chỉ học tập và công cụ phát triển phần mềm tiên tiến.",
      "Cầu nối giữa sinh viên IUH với các chuyên gia công nghệ (Google Developer Experts - GDE)."
    ],
    metrics: "4+ Workshop | 200+ Sinh viên tiếp cận | 95% Đánh giá hài lòng",
    tags: ["Google Cloud", "Gemini API", "Community Leadership", "Event Hosting"]
  },
  {
    id: "team-lead-chickengang",
    role: "Trưởng nhóm Nghiên cứu (Team Lead)",
    organization: "IUH-Chickengang Research Group",
    period: "2023 - Hiện tại",
    description: "Khởi xướng và điều phối nhóm nghiên cứu sinh viên tài năng chuyên sâu về AI, VQA, Machine Learning và Mô hình hóa Định lượng.",
    highlights: [
      "Dẫn dắt nhóm hoàn thiện và nộp thành công 01 bài báo khoa học về VQA được chấp nhận công bố.",
      "Thiết lập quy trình làm việc chuẩn học thuật: Rà soát tài liệu (Literature Review), Phản biện mã nguồn (Code Review) và Viết báo cáo khoa học bằng LaTeX.",
      "Mentoring trực tiếp kỹ năng lập trình Python nâng cao và xử lý dữ liệu cho các thành viên khóa sau."
    ],
    metrics: "1 Accepted Paper | 5 Thành viên nòng cốt | 100% Tiến độ đề ra",
    tags: ["Research Leadership", "VQA", "LaTeX", "Code Review", "Mentorship"]
  },
  {
    id: "event-coordinator-multiverse",
    role: "Trưởng ban Điều phối Sự kiện (Event Coordinator)",
    organization: "Sự kiện Công nghệ 'Project Multiverse' - IUH",
    period: "2024",
    description: "Chịu trách nhiệm tổng thể việc lên kịch bản, quản lý nguồn lực và điều phối hoạt động cho sự kiện trải nghiệm công nghệ đa nền tảng.",
    highlights: [
      "Quản lý đội ngũ 20+ cộng tác viên ban tổ chức, phân công nhiệm vụ truyền thông, hậu cần và kỹ thuật.",
      "Thu hút sự tham gia trực tiếp của hơn 300+ sinh viên công nghệ tại IUH và các trường lân cận.",
      "Tối ưu hóa ngân sách tổ chức và đảm bảo trải nghiệm tương tác liền mạch suốt 8 tiếng diễn ra chương trình."
    ],
    metrics: "300+ Sinh viên tham dự | 20+ Ban tổ chức | 96.4% Đánh giá hài lòng",
    tags: ["Project Management", "Event Logistics", "Team Coordination", "Budget Control"]
  },
  {
    id: "research-consultant",
    role: "Cố vấn Nghiên cứu (Research Consultant)",
    organization: "Dự án Nghiên cứu Sinh viên IUH",
    period: "2024 - Hiện tại",
    description: "Tư vấn phương pháp luận xử lý dữ liệu, chọn lựa mô hình và tối ưu hóa thuật toán cho các nhóm sinh viên làm đồ án tốt nghiệp.",
    highlights: [
      "Hướng dẫn cách thiết kế thí nghiệm khoa học và chuẩn hóa tập dữ liệu đánh giá (Benchmark Datasets).",
      "Tư vấn giải pháp xử lý mất cân bằng dữ liệu và tối ưu siêu tham số (Hyperparameter Tuning)."
    ],
    metrics: "3+ Nhóm dự án được cố vấn | Tăng điểm đánh giá đồ án trung bình +1.5",
    tags: ["Academic Consulting", "Experimental Design", "Data Preprocessing"]
  }
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    categoryName: "Core AI & Deep Learning",
    categoryEn: "Deep Learning & Computer Vision",
    description: "Kiến trúc mô hình học sâu, thị giác máy tính và xử lý ngôn ngữ tự nhiên đa thức.",
    skills: [
      { name: "Visual Question Answering (VQA)", level: 90, highlight: "Nghiên cứu chuyên sâu & Bài báo khoa học" },
      { name: "PyTorch & Computer Vision", level: 88, highlight: "ViT, ResNet, Attention Mechanisms" },
      { name: "Transformers & NLP", level: 85, highlight: "BERT, RoBERTa, Hugging Face" },
      { name: "Multimodal Fusion Networks", level: 86, highlight: "Bidirectional Cross-Attention" }
    ]
  },
  {
    categoryName: "Data Science & Analytics",
    categoryEn: "Data Analytics & Machine Learning",
    description: "Xử lý, phân tích khám phá (EDA) và xây dựng mô hình dự báo trên dữ liệu quy mô lớn.",
    skills: [
      { name: "Python (NumPy, Pandas, SciPy)", level: 92, highlight: "Thành thạo tối ưu hóa ma trận" },
      { name: "Machine Learning (Scikit-Learn)", level: 88, highlight: "Ensemble Methods, Regression, SVM" },
      { name: "Data Visualization (Matplotlib, Seaborn)", level: 85, highlight: "Trực quan hóa chỉ số & phân phối" },
      { name: "Statistical Modeling & Testing", level: 82, highlight: "Kiểm định giả thuyết, phân tích chuỗi thời gian" }
    ]
  },
  {
    categoryName: "Quantitative Finance & Alpha Signals",
    categoryEn: "Quant Signal Engineering",
    description: "Kỹ thuật trích xuất tín hiệu định lượng và tối ưu danh mục đầu tư tài chính.",
    skills: [
      { name: "WorldQuant BRAIN Platform", level: 86, highlight: "Mô phỏng 50+ Alphas chuẩn kiểm định" },
      { name: "Alpha Signal Generation", level: 84, highlight: "Biểu thức toán học, Z-score, Decay" },
      { name: "Backtesting & Risk Metrics", level: 85, highlight: "Sharpe Ratio, Turnover, Neutralization" }
    ]
  },
  {
    categoryName: "Graph Analytics & Optimization",
    categoryEn: "Graph Theory & Network Optimization",
    description: "Phân tích cấu trúc đồ thị mạng lưới và tối ưu hóa luồng dữ liệu.",
    skills: [
      { name: "NetworkX & Graph Algorithms", level: 85, highlight: "Eigenvector Centrality, Shortest Path" },
      { name: "Weka & Data Mining", level: 80, highlight: "Phân lớp dữ liệu & Dự đoán liên kết" },
      { name: "Community Detection (Louvain)", level: 82, highlight: "Phân cụm đồ thị quy mô lớn" }
    ]
  },
  {
    categoryName: "Developer Tools & Frameworks",
    categoryEn: "Engineering Tools & Infrastructure",
    description: "Môi trường lập trình, quản lý phiên bản và phát triển ứng dụng.",
    skills: [
      { name: "Git / GitHub Version Control", level: 88, highlight: "Quản lý nhánh & CI/CD workflow" },
      { name: "LaTeX Scientific Writing", level: 90, highlight: "Soạn thảo bài báo khoa học chuẩn IEEE/Springer" },
      { name: "Linux & Bash Scripting", level: 80, highlight: "Cấu hình môi trường Huấn luyện CUDA" },
      { name: "FastAPI / Express Web Services", level: 82, highlight: "Triển khai API dự báo AI" }
    ]
  }
];

export const CV_DOWNLOAD_INFO = {
  fileName: "CV_Nguyen_Minh_Hoang_DataScience_AI.pdf",
  lastUpdated: "Tháng 02/2025",
  languages: ["Tiếng Việt (Bản ngữ)", "Tiếng Anh (Đọc hiểu tài liệu chuyên ngành & Viết bài báo khoa học)"],
  summary: "Curriculum Vitae chi tiết bao gồm đầy đủ quá trình học tập tại IUH, danh mục bài báo khoa học VQA, các chiến lược Quant Alpha đã kiểm chứng, và thành tích vai trò Google Student Ambassador."
};
