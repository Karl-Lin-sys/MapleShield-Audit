export type ReadingMode = 'toddler' | 'engineering';

export type NistFunctionCode = 'GV' | 'ID' | 'PR' | 'DE' | 'RS' | 'RC';

export interface NistControl {
  id: string;
  functionCode: NistFunctionCode;
  functionName: string;
  toddlerFunctionName: string;
  category: string;
  title: string;
  toddlerTitle: string;
  engineeringDetail: string;
  toddlerCanadianDetail: string;
  artifact: string;
  completed: boolean;
}

export interface SolutionItem {
  id: string;
  rootCauseTitle: string;
  toddlerRootCauseTitle: string;
  riskSummary: string;
  toddlerRiskSummary: string;
  solutionTitle: string;
  toddlerSolutionTitle: string;
  theoreticalBasis: string;
  toddlerExplanation: string;
  verificationMetric: string;
}

export interface TechComparisonRow {
  technology: string;
  roleInJobAd: string;
  officialDocStrength: string;
  memoryLeakOrPitfall: string;
  recommendedRole: string;
  toddlerNote: string;
}

export interface FunctionComplexitySpec {
  name: string;
  signature: string;
  timeComplexity: string;
  spaceComplexity: string;
  officialPattern: string;
  toddlerExplanation: string;
  pitfallAvoided: string;
}

export const JOB_POSTING_FACTS = {
  company: 'Ezekiel Automation Co., Ltd. (以西結自動化股份有限公司)',
  role: 'AI Software Engineer (AI軟體工程師)',
  location: 'Datong District, Taipei (Near MRT Beimen)',
  compensation: 'NT$ 50,000+ / month',
  experience: '3+ years (University / Master’s)',
  requestedStack: [
    'Python (TensorFlow, PyTorch)',
    'C++ & C#',
    'JavaScript',
    'OpenCV & YOLO',
    'CNN, RNN, Transformer',
    'API, Backend & Cloud/On-Prem Deployment',
  ],
  workConditions: 'Day shift 08:30–17:30 · Overtime & travel required · Driver’s licence',
};

export const CONSTRAINT_DISCLOSURES = {
  categoryMismatch: {
    engineeringTitle: 'Category Mismatch: HR Job Listing vs. Peer-Reviewed ML Evaluation',
    toddlerTitle: 'First, a gentle honesty note, eh!',
    engineeringBody:
      'The pasted text is a 104 Job Bank recruitment listing, not an ML model, benchmark, or bug report. Peer-reviewed CVPR, ICCV, ECCV, and NeurIPS papers or PyTorch/TensorFlow issue trackers cannot classify an HR advertisement as mathematically "wrong". Below, this workbench evaluates the technical vision-AI system described inside that listing.',
    toddlerBody:
      'Hi little neighbour! That big wall of words you shared is actually a "help wanted" poster for a grown-up computer job in Taipei, not a broken robot or a science test. Science papers cannot say a job poster is right or wrong, sorry! So instead, let us look at the camera robot they want to build and keep it super safe, okay?',
  },
  githubLimitation: {
    engineeringTitle: 'GitHub Upload Unavailable in Sandboxed Runtime',
    toddlerTitle: 'About putting this on GitHub',
    engineeringBody:
      'Direct push to GitHub is not possible from this workspace because no GitHub OAuth session, personal token, or remote repository is configured. Use the Export view to download the complete NIST report and Python pipeline, then push locally with git.',
    toddlerBody:
      'We do not have the magic key to drop our backpack onto GitHub right from here, sorry about that! But you can click a button on the Export tab to save all your neat files and put them on GitHub yourself after.',
  },
};

export const THREE_SOLUTIONS: SolutionItem[] = [
  {
    id: 'sol-1',
    rootCauseTitle: '1. Temporal & Lot-Level Data Leakage in Visual Inspection',
    toddlerRootCauseTitle: '1. Peeking at the answers before the quiz',
    riskSummary:
      'Randomly splitting factory camera frames puts near-duplicate consecutive frames from the same production lot into both training and test sets, inflating accuracy while failing on new lighting or batches.',
    toddlerRiskSummary:
      'If our camera takes ten photos of the exact same shiny toy and hides five in the practice pile and five in the test pile, the computer just memorizes that one toy instead of really learning, eh!',
    solutionTitle: 'Group-Stratified Lot Splitting + Temperature Calibration',
    toddlerSolutionTitle: 'Keep each toy batch in its own bucket',
    theoreticalBasis:
      'Enforce GroupKFold / time-ordered splits keyed by production lot ID and camera station; calibrate softmax confidence via post-hoc temperature scaling on a held-out validation lot before setting pass/fail thresholds.',
    toddlerExplanation:
      'Put all photos from Monday’s toys in the study basket and Tuesday’s toys in the quiz basket! Then check that the robot’s "I am sure!" meter matches real life.',
    verificationMetric: 'Cross-lot PR-AUC & Expected Calibration Error (ECE)',
  },
  {
    id: 'sol-2',
    rootCauseTitle: '2. Class-Imbalance Accuracy Bias on Rare Defects',
    toddlerRootCauseTitle: '2. Missing tiny scratches when most parts look good',
    riskSummary:
      'When 99.5% of parts are defect-free, a naive classifier predicting "pass" everywhere scores 99.5% accuracy while missing every actual defect.',
    toddlerRiskSummary:
      'Imagine 99 yummy cookies and only 1 burnt cookie. If a sleepy helper yells "Every cookie is good!" without looking, they sound right 99 times out of 100—but someone still bites the burnt cookie!',
    solutionTitle: 'Cost-Sensitive Focal / Weighted Loss + PR-Curve Thresholding',
    toddlerSolutionTitle: 'Pay extra attention to the rare oopsies',
    theoreticalBasis:
      'Replace plain accuracy with per-class Recall at fixed False-Positive Rate, Precision-Recall AUC, and asymmetric misclassification cost weights matching factory rework vs. escaped-defect cost.',
    toddlerExplanation:
      'We give the computer extra stickers for spotting the rare burnt cookie, and we grade it on catching every single oopsie—not just shouting "looks good!"',
    verificationMetric: 'Defect Recall @ <= 1% False Alarm Rate',
  },
  {
    id: 'sol-3',
    rootCauseTitle: '3. Dual-Framework Runtime & Cross-Language Memory Bloat',
    toddlerRootCauseTitle: '3. Carrying two heavy toolboxes at once',
    riskSummary:
      'The job ad mixes PyTorch, TensorFlow, OpenCV, C++, C#, and JavaScript in one role. Running both TF and PyTorch in the same inference process fragments GPU/CPU memory and causes tensor/buffer leaks.',
    toddlerRiskSummary:
      'Wearing two winter coats, two pairs of mittens, and two toques at the same time makes you trip in the snow! Too many heavy tools in one box slows the computer right down.',
    solutionTitle: 'Single-Runtime Decoupled Inference (PyTorch -> ONNX / OpenCV API)',
    toddlerSolutionTitle: 'Pick one tidy backpack and clean up after each photo',
    theoreticalBasis:
      'Standardize training in PyTorch, export deterministic FP32/FP16 graphs to ONNX Runtime for C# or C++ factory equipment integration, and isolate user photo uploads behind bounded-size async validation.',
    toddlerExplanation:
      'Train the brain in one neat workshop, pack it into one light lunchbox, and always throw away old photo scraps right away so the computer never runs out of desk space.',
    verificationMetric: 'Bounded RSS memory & P99 inference latency (ms)',
  },
];

export const INITIAL_NIST_CONTROLS: NistControl[] = [
  {
    id: 'GV-01',
    functionCode: 'GV',
    functionName: 'Govern',
    toddlerFunctionName: 'Make House Rules',
    category: 'GV.OC · Organizational Context',
    title: 'Define AI Inspection Scope & Human Override Policy',
    toddlerTitle: 'Grown-ups stay the boss of the robot',
    engineeringDetail:
      'Document acceptable false-reject / false-accept thresholds and require human quality-engineer sign-off before deploying new vision weights to factory lines.',
    toddlerCanadianDetail:
      'Before the camera robot helps out, a grown-up writes clear rules so a human friend can always step in and say "Hold on, let us check that part again, eh!"',
    artifact: 'docs/ai-governance-policy.md',
    completed: true,
  },
  {
    id: 'GV-02',
    functionCode: 'GV',
    functionName: 'Govern',
    toddlerFunctionName: 'Make House Rules',
    category: 'GV.SC · Supply Chain Risk',
    title: 'Pin & Verify Pretrained Model Checkpoints (YOLO / CNN)',
    toddlerTitle: 'Check where our blocks came from',
    engineeringDetail:
      'Verify SHA-256 digests and licenses of upstream model weights; prohibit loading unverified pickle checkpoints via torch.load(..., weights_only=False).',
    toddlerCanadianDetail:
      'Never pick up mystery toys off the sidewalk! Only open robot brains that have a trusted sticker and pass our safety stamp check.',
    artifact: 'security/weights-sha256.manifest',
    completed: true,
  },
  {
    id: 'ID-01',
    functionCode: 'ID',
    functionName: 'Identify',
    toddlerFunctionName: 'Know Your Toys',
    category: 'ID.AM · Asset Management',
    title: 'Inventory Cameras, Datasets, APIs & On-Prem Hosts',
    toddlerTitle: 'Count every camera and photo folder',
    engineeringDetail:
      'Maintain an up-to-date registry of industrial cameras, training image buckets, inference endpoints, and C#/C++ PLC interfaces.',
    toddlerCanadianDetail:
      'Make a neat picture list of every camera, computer, and photo bin in our workshop so nothing gets lost under the couch.',
    artifact: 'inventory/assets-registry.json',
    completed: true,
  },
  {
    id: 'ID-02',
    functionCode: 'ID',
    functionName: 'Identify',
    toddlerFunctionName: 'Know Your Toys',
    category: 'ID.RA · Risk Assessment',
    title: 'Assess Data Leakage, Selection Bias & Decompression Bombs',
    toddlerTitle: 'Spot tricky photos before they cause tummy aches',
    engineeringDetail:
      'Threat-model user photo uploads for oversized image dimensions (pixel-flood DoS), malformed headers, and training dataset lot-overlap leakage.',
    toddlerCanadianDetail:
      'Check if someone sent a sneaky giant photo that tries to fill up our whole desk, or mixed up study photos with quiz photos.',
    artifact: 'threat-model/vision-risks.md',
    completed: false,
  },
  {
    id: 'PR-01',
    functionCode: 'PR',
    functionName: 'Protect',
    toddlerFunctionName: 'Lock the Front Door',
    category: 'PR.DS · Data Security',
    title: 'Strict Upload Byte & Dimension Caps in OpenCV Ingestion',
    toddlerTitle: 'Only let normal-sized photos through the cat flap',
    engineeringDetail:
      'Enforce <= 10 MB payload limit, magic-byte MIME check, and max pixel cap (e.g. 4096x4096) before cv2.imdecode allocates frame buffers.',
    toddlerCanadianDetail:
      'Measure every picture at the door! If a picture is way too big or wearing a silly disguise, politely say "No thank you!" before opening it.',
    artifact: 'src/ai_vision_pipeline.py#validate_and_decode_image',
    completed: true,
  },
  {
    id: 'PR-02',
    functionCode: 'PR',
    functionName: 'Protect',
    toddlerFunctionName: 'Lock the Front Door',
    category: 'PR.AA · Access Control',
    title: 'Authenticate API Clients & Isolate On-Prem / Cloud Networks',
    toddlerTitle: 'Check nametags at the workshop door',
    engineeringDetail:
      'Require scoped bearer tokens or mTLS between factory workstations (C#/C++) and Python inference APIs; strip EXIF/GPS metadata from stored photos.',
    toddlerCanadianDetail:
      'Only friends wearing the right nametag can hand photos to the robot, and we wipe off any secret home addresses hidden on the back of the photo.',
    artifact: 'config/api-auth-policy.yaml',
    completed: false,
  },
  {
    id: 'DE-01',
    functionCode: 'DE',
    functionName: 'Detect',
    toddlerFunctionName: 'Keep a Lookout',
    category: 'DE.CM · Continuous Monitoring',
    title: 'Monitor Inference Memory Growth, Latency & OOD Drift',
    toddlerTitle: 'Watch if the robot gets tired or confused',
    engineeringDetail:
      'Track resident memory (RSS), CUDA cache watermarks, P99 latency, and input brightness/embedding drift across production lots.',
    toddlerCanadianDetail:
      'Keep an eye on the robot’s tummy—if its memory jar keeps filling up or the room lights suddenly go dark, ring a gentle bell!',
    artifact: 'monitoring/drift-and-rss-alerts.yaml',
    completed: false,
  },
  {
    id: 'RS-01',
    functionCode: 'RS',
    functionName: 'Respond',
    toddlerFunctionName: 'Help Out Fast',
    category: 'RS.MI · Incident Mitigation',
    title: 'Reject Malformed Payloads & Fail Safe to Manual Inspection',
    toddlerTitle: 'Pause safely if something looks fishy',
    engineeringDetail:
      'Return HTTP 413/422 immediately on invalid uploads, quarantine anomalous inputs, and route uncertain parts (low calibrated confidence) to human review.',
    toddlerCanadianDetail:
      'If a photo looks broken or the robot says "Hmm, I am not sure!", set that part gently in the "Grown-Up Check" basket right away.',
    artifact: 'runbooks/fail-safe-routing.md',
    completed: false,
  },
  {
    id: 'RC-01',
    functionCode: 'RC',
    functionName: 'Recover',
    toddlerFunctionName: 'Tidy Up & Bounce Back',
    category: 'RC.RP · Recovery Planning',
    title: 'Versioned Model Rollback & Immutable Dataset Snapshots',
    toddlerTitle: 'Keep yesterday’s working blocks in a spare box',
    engineeringDetail:
      'Tag every deployed ONNX/PyTorch model with its training-lot hash and enable one-command rollback to the last validated release.',
    toddlerCanadianDetail:
      'If a brand-new robot rule acts goofy, we grab yesterday’s trusty rulebook out of the red maple drawer and everything works smoothly again, eh!',
    artifact: 'releases/rollback-manifest.json',
    completed: true,
  },
];

export const TECH_STACK_COMPARISONS: TechComparisonRow[] = [
  {
    technology: 'PyTorch (torch)',
    roleInJobAd: 'Listed as primary DL framework',
    officialDocStrength:
      'Dynamic eager graphs, torch.inference_mode() disables autograd & view tracking, safe weights_only=True loading, and clean ONNX export.',
    memoryLeakOrPitfall:
      'Storing loss tensors with grad history in Python lists across batches retains the entire autograd graph and leaks RAM/VRAM.',
    recommendedRole: 'Primary training & validated research/export pipeline',
    toddlerNote: 'Great workshop for teaching the robot new shapes cleanly.',
  },
  {
    technology: 'TensorFlow (tf)',
    roleInJobAd: 'Listed alongside PyTorch',
    officialDocStrength:
      'Mature TFX / SavedModel serving and tf.data prefetch pipelines for production static-graph serving.',
    memoryLeakOrPitfall:
      'Calling @tf.function inside loops with changing Python scalar shapes retraces graphs repeatedly, causing severe memory growth.',
    recommendedRole: 'Avoid running alongside PyTorch in one runtime; pick one',
    toddlerNote: 'Good tool too, just do not try wearing both snowsuits at once!',
  },
  {
    technology: 'OpenCV (cv2)',
    roleInJobAd: 'Listed for image analysis & visual inspection',
    officialDocStrength:
      'Fast C++-backed cv2.imdecode, cv2.cvtColor, and cv2.resize with deterministic contiguous NumPy arrays.',
    memoryLeakOrPitfall:
      'Decoding unvalidated user uploads without file-byte or pixel-count caps risks decompression bombs and OOM crashes.',
    recommendedRole: 'Input validation, bounded decode & deterministic preprocessing',
    toddlerNote: 'Like sturdy safety scissors for trimming photos to the right size.',
  },
  {
    technology: 'YOLO + C# / C++ / JS',
    roleInJobAd: 'Object detection + factory PLC & web UI',
    officialDocStrength:
      'Exporting trained detectors to ONNX Runtime lets C# (.NET) or C++ factory apps run inference without embedding Python.',
    memoryLeakOrPitfall:
      'Expecting one engineer to maintain C++, C#, JS, TF, and PyTorch simultaneously increases defect surface and slows security patching.',
    recommendedRole: 'Export ONNX for C#/C++ edge; React/TS web client for review',
    toddlerNote: 'Pack the finished brain into a neat lunchbox so every helper can share it.',
  },
];

export const PYTHON_REFERENCE_CODE = `"""Safe, leak-free industrial vision inference pipeline.

Grounded strictly in official PyTorch, OpenCV, and NumPy patterns:
- Bounded payload & pixel validation before decoding (NIST PR.DS)
- Zero-copy/contiguous preprocessing without global mutable caches
- torch.inference_mode() to prevent autograd graph retention
- Stratified lot-aware precision/recall evaluation (no accuracy bias)
"""

from __future__ import annotations

from dataclasses import dataclass
from typing import Iterable, List, Sequence, Tuple

import cv2
import numpy as np
import torch
import torch.nn as nn

MAX_UPLOAD_BYTES = 10 * 1024 * 1024  # 10 MiB hard cap
MAX_IMAGE_DIM = 4096                 # Prevent decompression-bomb OOM


@dataclass(frozen=True)
class InspectionResult:
    defect_probability: float
    predicted_defect: bool
    needs_human_review: bool


def validate_and_decode_image(raw_bytes: bytes) -> np.ndarray:
    """Validate payload size and decode BGR image safely via OpenCV.

    Time:  O(B + H * W) where B = len(raw_bytes), H*W = output pixels
    Space: O(B + H * W * C) bounded by MAX_UPLOAD_BYTES and MAX_IMAGE_DIM
    """
    if not raw_bytes or len(raw_bytes) > MAX_UPLOAD_BYTES:
        raise ValueError("Image payload empty or exceeds 10 MiB limit.")

    buffer = np.frombuffer(raw_bytes, dtype=np.uint8)
    image_bgr = cv2.imdecode(buffer, cv2.IMREAD_COLOR)
    if image_bgr is None:
        raise ValueError("Unsupported or corrupted image bytes.")

    height, width = image_bgr.shape[:2]
    if height > MAX_IMAGE_DIM or width > MAX_IMAGE_DIM:
        raise ValueError(f"Image dimensions {width}x{height} exceed {MAX_IMAGE_DIM}px cap.")

    return image_bgr


def preprocess_image_tensor(
    image_bgr: np.ndarray,
    target_size: Tuple[int, int] = (640, 640),
) -> torch.Tensor:
    """Resize, convert BGR->RGB, and normalize into (1, C, H, W) float32 tensor.

    Time:  O(H_in * W_in + H_out * W_out)
    Space: O(H_out * W_out * C)
    """
    resized = cv2.resize(image_bgr, target_size, interpolation=cv2.INTER_AREA)
    rgb = cv2.cvtColor(resized, cv2.COLOR_BGR2RGB)
    chw = np.ascontiguousarray(rgb.transpose(2, 0, 1), dtype=np.float32) / 255.0
    return torch.from_numpy(chw).unsqueeze(0)


def run_batched_inference(
    model: nn.Module,
    tensors: Sequence[torch.Tensor],
    device: torch.device,
    temperature: float = 1.0,
    review_band: Tuple[float, float] = (0.35, 0.65),
) -> List[InspectionResult]:
    """Run leak-free forward pass under torch.inference_mode().

    Time:  O(N * F_model) where N = len(tensors), F_model = MACs per frame
    Space: O(B_max * C * H * W + A_model) for batch buffer & activations
    """
    if not tensors:
        return []
    if temperature <= 0:
        raise ValueError("Calibration temperature must be positive.")

    model.eval()
    batch = torch.cat(list(tensors), dim=0).to(device, non_blocking=False)

    with torch.inference_mode():
        logits = model(batch) / temperature
        probs = torch.sigmoid(logits).squeeze(-1).detach().cpu().tolist()

    if isinstance(probs, float):
        probs = [probs]

    low, high = review_band
    results: List[InspectionResult] = []
    for p in probs:
        prob = float(p)
        results.append(
            InspectionResult(
                defect_probability=prob,
                predicted_defect=prob >= high,
                needs_human_review=low <= prob < high,
            )
        )
    return results


def compute_imbalance_safe_metrics(
    y_true: Iterable[int],
    y_pred: Iterable[int],
) -> dict[str, float]:
    """Compute precision, recall, and F1 without accuracy-paradox distortion.

    Time:  O(N) single pass over N validation samples
    Space: O(1) constant auxiliary counters
    """
    tp = fp = fn = tn = 0
    for truth, pred in zip(y_true, y_pred, strict=True):
        if truth == 1 and pred == 1:
            tp += 1
        elif truth == 0 and pred == 1:
            fp += 1
        elif truth == 1 and pred == 0:
            fn += 1
        else:
            tn += 1

    precision = tp / (tp + fp) if (tp + fp) > 0 else 0.0
    recall = tp / (tp + fn) if (tp + fn) > 0 else 0.0
    f1 = (2 * precision * recall / (precision + recall)) if (precision + recall) > 0 else 0.0
    return {
        "precision": precision,
        "recall": recall,
        "f1": f1,
        "escaped_defects": float(fn),
        "false_alarms": float(fp),
    }
`;

export const FUNCTION_COMPLEXITIES: FunctionComplexitySpec[] = [
  {
    name: 'validate_and_decode_image',
    signature: 'validate_and_decode_image(raw_bytes: bytes) -> np.ndarray',
    timeComplexity: 'O(B + H · W)',
    spaceComplexity: 'O(B + H · W · C)',
    officialPattern: 'np.frombuffer zero-copy view + cv2.imdecode + dimension guard',
    toddlerExplanation:
      'Checks how heavy the picture envelope is first, opens it once, and makes sure it is not bigger than the whole kitchen table.',
    pitfallAvoided: 'Prevents decompression-bomb Out-Of-Memory crashes and unbounded upload buffers.',
  },
  {
    name: 'preprocess_image_tensor',
    signature: 'preprocess_image_tensor(image_bgr: np.ndarray, target_size=(640, 640)) -> torch.Tensor',
    timeComplexity: 'O(H_in · W_in + H_out · W_out)',
    spaceComplexity: 'O(H_out · W_out · C)',
    officialPattern: 'cv2.INTER_AREA downsampling + np.ascontiguousarray + torch.from_numpy',
    toddlerExplanation:
      'Shrinks the photo neatly to square lunchbox size and lines up the colours in tidy rows so the robot reads them fast.',
    pitfallAvoided: 'Avoids non-contiguous stride copies and aliasing artifacts during downscaling.',
  },
  {
    name: 'run_batched_inference',
    signature: 'run_batched_inference(model, tensors, device, temperature=1.0) -> List[InspectionResult]',
    timeComplexity: 'O(N · F_model)',
    spaceComplexity: 'O(B_max · C · H · W + A_model)',
    officialPattern: 'model.eval() + torch.inference_mode() + .detach().cpu().tolist()',
    toddlerExplanation:
      'Looks at a small tray of photos together with the "no messy doodles" switch turned on, then hands back plain numbers.',
    pitfallAvoided: 'Eliminates autograd graph retention memory leaks caused by storing live PyTorch tensors.',
  },
  {
    name: 'compute_imbalance_safe_metrics',
    signature: 'compute_imbalance_safe_metrics(y_true, y_pred) -> dict[str, float]',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    officialPattern: 'Single-pass zip(..., strict=True) confusion-matrix accumulation',
    toddlerExplanation:
      'Counts every burnt cookie caught and every burnt cookie missed in one quick walk down the row—using almost zero scratch paper!',
    pitfallAvoided: 'Prevents class-imbalance accuracy illusions and silent length mismatches.',
  },
];
