"use client";
import React from "react";

// NOTE: Generated from Figma design context for "Cadastro - Módulo de Serviços"
// Uses Tailwind utility classes with CSS variables that include fallbacks defined by the design system

const imgProfileImage = "https://www.figma.com/api/mcp/asset/0b668b66-a13e-455e-ba1f-62ade3089d1c";
const imgVector = "https://www.figma.com/api/mcp/asset/bfdae2db-be9b-45bb-bc10-af046775cfcf";
const img = "https://www.figma.com/api/mcp/asset/73d2a76a-7af0-473b-b36d-d0a2cac9c92e";
const img1 = "https://www.figma.com/api/mcp/asset/ac55bcfd-3aa0-4b67-987a-9a1877ea9571";
const imgVector1 = "https://www.figma.com/api/mcp/asset/6bcabb2c-00fc-44af-8997-d0f2b92fa1f9";
const imgVector2 = "https://www.figma.com/api/mcp/asset/fe97c669-b98e-409b-9cea-1139870330b1";
const imgVector3 = "https://www.figma.com/api/mcp/asset/410b658c-f902-488e-8f73-868453a38418";
const img2 = "https://www.figma.com/api/mcp/asset/a9de2030-b13f-4616-8a87-fa6039bec3a6";
const img3 = "https://www.figma.com/api/mcp/asset/1f5e2cb8-269d-49d9-8e7c-9506733b3569";
const imgVector4 = "https://www.figma.com/api/mcp/asset/c21ad9a9-a0a8-4c39-b49c-ab28a8df80e8";
const imgVector5 = "https://www.figma.com/api/mcp/asset/9b04f295-7b97-43c5-9bc3-7dffaa218f19";
const imgVector6 = "https://www.figma.com/api/mcp/asset/1764a2a0-2407-4c48-b697-15b4713e8844";
const imgRround = "https://www.figma.com/api/mcp/asset/1bc7046c-40c0-4ffb-bc31-83369ff57e8a";
const img4 = "https://www.figma.com/api/mcp/asset/439b5845-8174-4b87-9128-e386e5ddff22";
const img5 = "https://www.figma.com/api/mcp/asset/e8e637cb-c166-4108-b58a-d53065192c9f";
const imgVector7 = "https://www.figma.com/api/mcp/asset/8075f171-434b-4e35-b572-61648db8f87a";
const imgVector8 = "https://www.figma.com/api/mcp/asset/d35e2c67-323e-4124-88e2-cc3bb9e3e216";
const imgVector9 = "https://www.figma.com/api/mcp/asset/5470c986-be12-4e99-aba4-37a94ac71041";
const img6 = "https://www.figma.com/api/mcp/asset/ca668de9-0f0c-4899-982f-60b5c2b9c764";
const img7 = "https://www.figma.com/api/mcp/asset/9c0bfe43-1563-44b3-9426-d47a85b881b2";
const img8 = "https://www.figma.com/api/mcp/asset/aab979e8-3602-4525-af7d-3fc007f32aeb";
const img9 = "https://www.figma.com/api/mcp/asset/93972352-cdf6-4b41-beab-32f7a59b3572";
const img10 = "https://www.figma.com/api/mcp/asset/8c95d9e3-2d9b-452c-8548-51f2fa098f1b";
const img11 = "https://www.figma.com/api/mcp/asset/e2ada2af-976e-4714-97a7-956c40a130c6";
const imgVector10 = "https://www.figma.com/api/mcp/asset/2a627223-24c8-468c-9a12-ed67cc415796";
const img12 = "https://www.figma.com/api/mcp/asset/060e2020-21f1-45bf-9b75-9981772e72f7";
const img13 = "https://www.figma.com/api/mcp/asset/85c1fd20-36d4-456c-a793-cc25df362d93";
const img14 = "https://www.figma.com/api/mcp/asset/9f17c578-1467-4871-996f-23bd3686ea5e";
const img15 = "https://www.figma.com/api/mcp/asset/402e0c81-8a25-4058-8e9c-2d1c3754f5fc";
const imgDropdownContainer = "https://www.figma.com/api/mcp/asset/3ee7e935-4144-45f0-b307-5d535ec89ded";
const img16 = "https://www.figma.com/api/mcp/asset/7efd0324-d61b-41e7-b9da-9c291e1bacba";
const img17 = "https://www.figma.com/api/mcp/asset/5f49c6a5-d280-47e6-a93c-295d4b4d88ff";
const imgVector11 = "https://www.figma.com/api/mcp/asset/15d17f6c-44d3-4198-bd3c-9e315cd94cd4";
const imgVector12 = "https://www.figma.com/api/mcp/asset/8b15ca58-9502-45d4-a94a-9336cc08b29a";
const imgVector13 = "https://www.figma.com/api/mcp/asset/ef7f6b88-d15b-49ca-9b2e-13ecf9d74958";
const imgVector14 = "https://www.figma.com/api/mcp/asset/b2223b30-ea24-4f35-8225-066946464692";
const imgVector15 = "https://www.figma.com/api/mcp/asset/fbc58bf1-96a4-4f75-affa-d58fb3c823a3";
const imgVector16 = "https://www.figma.com/api/mcp/asset/da177547-c59e-4747-b1c5-aa4b39497a52";
const imgVector17 = "https://www.figma.com/api/mcp/asset/3687ff5f-909a-42de-8b73-120085a4e53f";
const imgVector18 = "https://www.figma.com/api/mcp/asset/5b3b0eb8-fc8e-4fcd-9996-59ff18d9f35c";
const imgVector19 = "https://www.figma.com/api/mcp/asset/1ff27a17-4566-42ba-87a0-1178ae9fab99";
const imgVector20 = "https://www.figma.com/api/mcp/asset/2bfe38e0-22b7-4b6f-b5e3-1a94647b231f";
const imgCircle = "https://www.figma.com/api/mcp/asset/59d91028-74eb-4951-9b3c-f87957e6a94d";
const imgVector21 = "https://www.figma.com/api/mcp/asset/58a57cc7-4f38-4b99-8214-37d235b60e01";
const imgVector22 = "https://www.figma.com/api/mcp/asset/cd459060-9d9b-4105-8c13-3b84acc5890c";
const imgVector23 = "https://www.figma.com/api/mcp/asset/fa58184d-ffec-4f2d-a2fa-75e79a219bcf";
const imgVector24 = "https://www.figma.com/api/mcp/asset/70f17be5-78f6-4cb1-98b3-db2cc99276ee";
const imgContent = "https://www.figma.com/api/mcp/asset/b3ce4c69-f83e-466a-b458-efc97196deb0";
const img18 = "https://www.figma.com/api/mcp/asset/f8ef7c65-e459-4c22-8c11-ea4b486543ae";
const img19 = "https://www.figma.com/api/mcp/asset/98aadaeb-7c7a-4ede-aa39-abca81ff2211";
const imgDivider = "https://www.figma.com/api/mcp/asset/2f95474a-840c-43e4-858e-71700a4aa68c";
const img20 = "https://www.figma.com/api/mcp/asset/80954130-71c5-4861-8dde-db45ab7e718e";
const img21 = "https://www.figma.com/api/mcp/asset/4adfafb2-e283-4746-8526-8b0fae8c5d7b";
const imgDivider1 = "https://www.figma.com/api/mcp/asset/dc55e057-e06b-49b8-aa6c-67b8d10c1d35";

type PlusCircleProps = {
  className?: string;
  format?: "Outline";
  weight?: "Regular";
};

function PlusCircle({ className, format = "Outline", weight = "Regular" }: PlusCircleProps) {
  return (
    <div className={className} data-name="Format=Outline, Weight=Regular" data-node-id="564:3953">
      <div className="absolute inset-[9.375%]" data-name="Vector" data-node-id="564:3965">
        <img alt="" className="block max-w-none size-full" src={imgVector} />
      </div>
    </div>
  );
}

type TextFieldProps = {
  className?: string;
  helperText?: string;
  showIconRight?: boolean;
  showMandatory?: boolean;
  showLabel?: boolean;
  showHelperText?: boolean;
  placeholder?: string;
  label?: string;
  textType?: "Input" | "Text-Box" | "URL";
  state?: "Default" | "Active" | "Selected";
  size?: "Medium" | "Small";
};

function TextField({ className, helperText = "Helper text", showIconRight = true, showMandatory = true, showLabel = true, showHelperText = true, placeholder = "Placeholder", label = "Label", textType = "Text-Box", state = "Default", size = "Medium" }: TextFieldProps) {
  return (
    <div className={className} data-name="Text Type=Text-Box, State=Default, Size=Medium" data-node-id="6927:13911">
      {showLabel && (
        <div className="content-stretch flex gap-[var(--corner-radius01,4px)] items-start relative shrink-0 w-full" data-name="Title" data-node-id="6927:13939">
          <p className="font-['Poppins:Medium',sans-serif] leading-[16px] not-italic relative shrink-0 text-[16px] text-[color:var(--text-field\/core\/atom-textfield-label,#6d6d6d)]" data-node-id="6927:13940">
            {label}
          </p>
          {showMandatory && (
            <div className="relative shrink-0 size-[12px]" data-name="Asterisk" data-node-id="6927:13941">
              <div className="absolute inset-[10.94%_14.06%]" data-name="Vector" data-node-id="I6927:13941;8899:3951">
                <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 85, 85, 1)" } as React.CSSProperties}>
                  <img alt="" className="block max-w-none size-full" src={img} />
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      <div className="border border-[var(--text-field\/default\/atom-textfield-stroke-default,#d1d1d1)] border-solid box-border content-stretch flex flex-col gap-[8px] h-[128px] items-start px-[var(--spacing-04,16px)] py-[var(--spacing-03,12px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0 w-full" data-name="Input-Area" data-node-id="6927:13942">
        <div className="box-border content-stretch flex items-center justify-between p-[var(--spacing-00,0px)] relative shrink-0 w-full" data-name="Area-Text" data-node-id="6927:13943">
          <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative shrink-0" data-name="Icon-texto" data-node-id="6927:13944">
            <p className="flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative shrink-0 text-[14px] text-[color:var(--text-field\/default\/atom-textfield-content-default,#888888)] whitespace-pre-wrap" data-node-id="6927:13946">
              {placeholder}
            </p>
          </div>
          {showIconRight && (
            <div className="content-stretch flex items-start justify-end relative shrink-0 w-[16px]" data-name="Area-Button" data-node-id="6927:13947">
              {showIconRight && (
                <div className="relative shrink-0 size-[16px]" data-name="Info" data-node-id="6927:13948">
                  <div className="absolute inset-[9.375%]" data-name="Vector" data-node-id="I6927:13948;8899:86677">
                    <div className="absolute inset-0" style={{ "--fill-0": "rgba(136, 136, 136, 1)" } as React.CSSProperties}>
                      <img alt="" className="block max-w-none size-full" src={img1} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      {showHelperText && (
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Help" data-node-id="6927:13949">
          <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-field\/default\/atom-textfield-helpertext-default,#888888)] w-full whitespace-pre-wrap" data-node-id="6927:13950">
            {helperText}
          </p>
        </div>
      )}
    </div>
  );
}

type CaretDownProps = {
  className?: string;
  format?: "Outline" | "Stroke";
  weight?: "Bold" | "Duotone" | "Fill" | "Light" | "Regular" | "Thin";
};

function CaretDown({ className, format = "Outline", weight = "Regular" }: CaretDownProps) {
  return (
    <div className={className} data-name="Format=Outline, Weight=Regular" data-node-id="566:5583">
      <div className="absolute inset-[34.37%_15.62%_28.12%_15.62%]" data-name="Vector" data-node-id="566:5595">
        <img alt="" className="block max-w-none size-full" src={imgVector1} />
      </div>
    </div>
  );
}

type XProps = {
  className?: string;
  format?: "Outline";
  weight?: "Bold" | "Regular";
};

function X({ className, format = "Outline", weight = "Regular" }: XProps) {
  return (
    <div className={className} data-name="Format=Outline, Weight=Regular" data-node-id="803:3689">
      <div className="absolute inset-[18.748%]" data-name="Vector" data-node-id="803:3701">
        <img alt="" className="block max-w-none size-full" src={imgVector2} />
      </div>
    </div>
  );
}

type AsteriskProps = {
  className?: string;
  format?: "Outline";
  weight?: "Bold";
};

function Asterisk({ className, format = "Outline", weight = "Bold" }: AsteriskProps) {
  return (
    <div className={className} data-name="Format=Outline, Weight=Bold" data-node-id="566:1112">
      <div className="absolute inset-[10.94%_14.06%]" data-name="Vector" data-node-id="566:1124">
        <img alt="" className="block max-w-none size-full" src={imgVector3} />
      </div>
    </div>
  );
}

type MoleculeItemSelectProps = {
  className?: string;
  icon?: boolean;
  text?: string;
  state?: "Hover" | "Default" | "Selected";
  variante?: "Medium" | "Small";
};

function MoleculeItemSelect({ className, icon = true, text = "Nome", state = "Default", variante = "Medium" }: MoleculeItemSelectProps) {
  if (state === "Selected" && variante === "Medium") {
    return (
      <div className={className} data-name="State=Selected, Variante=Medium" data-node-id="7080:16642">
        <p className="flex-[1_0_0] font-['Poppins:Medium',sans-serif] leading-[14px] min-h-px min-w-px not-italic relative shrink-0 text-[14px] text-[color:var(--select\/organisms\/atom-select-item-text-selected,#0c0c0c)] whitespace-pre-wrap" data-node-id="7080:16652">
          {text}
        </p>
        {icon && (
          <div className="relative shrink-0 size-[16px]" data-name="Icon" data-node-id="7080:16653">
            <div className="absolute inset-[25%_9.37%_18.75%_12.5%]" data-name="Vector" data-node-id="I7080:16653;8899:43384">
              <div className="absolute inset-0" style={{ "--fill-0": "rgba(12, 12, 12, 1)" } as React.CSSProperties}>
                <img alt="" className="block max-w-none size-full" src={img2} />
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
  return (
    <div className={className} data-name="State=Default, Variante=Medium" data-node-id="7080:16638">
      {icon && (
        <div className="relative shrink-0 size-[16px]" data-name="Icon" data-node-id="7080:16644">
          <div className="absolute inset-[9.375%]" data-name="Vector" data-node-id="I7080:16644;8899:14134">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(136, 136, 136, 1)" } as React.CSSProperties}>
              <img alt="" className="block max-w-none size-full" src={img3} />
            </div>
          </div>
        </div>
      )}
      <p className="flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[14px] min-h-px min-w-px not-italic relative shrink-0 text-[14px] text-[color:var(--select\/organisms\/atom-select-item-text-default,#888888)] whitespace-pre-wrap" data-node-id="7080:16645">
        {text}
      </p>
    </div>
  );
}

type MagnifyingGlassProps = {
  className?: string;
  format?: "Outline" | "Stroke";
  weight?: "Bold" | "Duotone" | "Fill" | "Light" | "Regular" | "Thin";
};

function MagnifyingGlass({ className, format = "Outline", weight = "Regular" }: MagnifyingGlassProps) {
  if (format === "Outline" && weight === "Bold") {
    return (
      <div className={className} data-name="Format=Outline, Weight=Bold" data-node-id="566:1158">
        <div className="absolute inset-[7.73%_7.79%_7.79%_7.73%]" data-name="Vector" data-node-id="566:1170">
          <img alt="" className="block max-w-none size-full" src={imgVector4} />
        </div>
      </div>
    );
  }
  return (
    <div className={className} data-name="Format=Outline, Weight=Regular" data-node-id="566:1155">
      <div className="absolute inset-[9.29%_9.37%_9.37%_9.29%]" data-name="Vector" data-node-id="566:1167">
        <img alt="" className="block max-w-none size-full" src={imgVector5} />
      </div>
    </div>
  );
}

type MomentoDeExigenciaProps = {
  className?: string;
  variant?: "Default" | "Selected" | "Active" | "Variant4";
};

function MomentoDeExigencia({ className, variant = "Default" }: MomentoDeExigenciaProps) {
  return (
    <div className={className} data-name="Variant=Default" data-node-id="8763:63518">
      <div className="box-border content-stretch flex flex-col gap-[var(--spacing-02,8px)] items-start p-[var(--spacing-00,0px)] relative shrink-0 w-full" data-name="Select-Field" data-node-id="8763:63519">
        <div className="box-border content-stretch flex gap-[var(--spacing-01,4px)] items-start p-[var(--spacing-00,0px)] relative shrink-0 w-full" data-name="Title" data-node-id="I8763:63519;4406:10380">
          <p className="font-['Poppins:Medium',sans-serif] leading-[16px] not-italic relative shrink-0 text-[16px] text-[color:var(--select\/core\/atom-select-label,#6d6d6d)]" data-node-id="I8763:63519;4406:10381">
            Momento de exigência
          </p>
          <Asterisk className="relative shrink-0 size-[12px]" />
        </div>
        <button className="border border-[var(--select\/default\/atom-select-stroke-default,#d1d1d1)] border-solid box-border content-stretch cursor-pointer flex gap-[var(--spacing-02,8px)] items-center overflow-visible p-[var(--spacing-04,16px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0 w-full" data-name="Input area" data-node-id="I8763:63519;4406:10383">
          <div className="box-border content-stretch flex flex-[1_0_0] gap-[var(--spacing-02,8px)] items-center min-h-px min-w-px p-[var(--spacing-00,0px)] relative shrink-0" data-name="Icont-Texto" data-node-id="I8763:63519;4406:10384">
            <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[14px] text-[color:var(--select\/default\/atom-select-content-default,#888888)]" data-node-id="I8763:63519;4406:10386">
              Selecione
            </p>
          </div>
          <div className="box-border content-stretch flex gap-[var(--spacing-00,0px)] items-center p-[var(--spacing-00,0px)] relative shrink-0" data-name="Botão" data-node-id="I8763:63519;4406:10387" role="button" tabIndex={0}>
            <CaretDown className="relative shrink-0 size-[16px]" />
          </div>
        </button>
      </div>
    </div>
  );
}

type CheckCircleProps = {
  className?: string;
  format?: "Outline";
  weight?: "Regular";
};

function CheckCircle({ className, format = "Outline", weight = "Regular" }: CheckCircleProps) {
  return (
    <div className={className} data-name="Format=Outline, Weight=Regular" data-node-id="690:2145">
      <div className="absolute inset-[9.375%]" data-name="Vector" data-node-id="690:2157">
        <img alt="" className="block max-w-none size-full" src={imgVector6} />
      </div>
    </div>
  );
}

type RadioButtonProps = {
  className?: string;
  option?: "Active" | "Default";
};

function RadioButton({ className, option = "Default" }: RadioButtonProps) {
  if (option === "Active") {
    return (
      <button className={className} data-name="Option=Active" data-node-id="7080:17650">
        <div className="content-stretch flex gap-[var(--espaçamento\/spacing_xs,8px)] items-start relative shrink-0" data-name="Active" data-node-id="7080:17655">
          <div className="relative shrink-0 size-[16px]" data-name="Rround" data-node-id="7080:17656">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 126, 36, 1)", "--stroke-0": "rgba(255, 126, 36, 1)" } as React.CSSProperties}>
              <img alt="" className="block max-w-none size-full" src={imgRround} />
            </div>
          </div>
        </div>
      </button>
    );
  }
  return (
    <div className={className} data-name="Option=Default" data-node-id="7080:17649">
      <div className="content-stretch flex gap-[var(--espaçamento\/spacing_xs,8px)] h-[16px] items-start relative shrink-0" data-name="Off" data-node-id="7080:17653">
        <div className="bg-[var(--buttons\/radio\/default\/atom-radiobt-background-default,#ffffff)] border border-[var(--buttons\/radio\/default\/atom-radiobt-stroke-default,#888888)] border-solid rounded-[16px] shrink-0 size-[16px]" data-name="Rround" data-node-id="7080:17654" />
      </div>
    </div>
  );
}

type CountInputAreaProps = {
  className?: string;
  countNumber?: string;
};

function CountInputArea({ className, countNumber = "01" }: CountInputAreaProps) {
  return (
    <div className={className} data-name="Count-Input-Area" data-node-id="8752:49993">
      <div className="box-border content-stretch flex gap-[var(--spacing-00,0px)] items-center justify-center p-[var(--spacing-00,0px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0 size-[48px]" data-name="Difficulty-Level-Controller" data-node-id="8752:49994">
        <div className="relative shrink-0 size-[16px]" data-name="Minus" data-node-id="I8752:49994;6700:292">
          <div className="absolute inset-[46.88%_12.5%]" data-name="Vector" data-node-id="I8752:49994;6700:292;8899:51807">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(136, 136, 136, 1)" } as React.CSSProperties}>
              <img alt="" className="block max-w-none size-full" src={img4} />
            </div>
          </div>
        </div>
      </div>
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[14px] text-[color:var(--counter\/atom-counter-text,#888888)] text-center" data-node-id="8752:49995">
        {countNumber}
      </p>
      <div className="box-border content-stretch flex gap-[var(--spacing-00,0px)] items-center justify-center p-[var(--spacing-00,0px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0 size-[48px]" data-name="Difficulty-Level-Controller" data-node-id="8752:49996">
        <div className="relative shrink-0 size-[16px]" data-name="Plus" data-node-id="I8752:49996;6700:295">
          <div className="absolute inset-[12.5%]" data-name="Vector" data-node-id="I8752:49996;6700:295;8899:53773">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(136, 136, 136, 1)" } as React.CSSProperties}>
              <img alt="" className="block max-w-none size-full" src={img5} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type CheckProps = {
  className?: string;
  format?: "Outline" | "Stroke";
  weight?: "Regular";
};

function Check({ className, format = "Outline", weight = "Regular" }: CheckProps) {
  if (format === "Stroke" && weight === "Regular") {
    return (
      <div className={className} data-name="Format=Stroke, Weight=Regular" data-node-id="4749:13680">
        <div className="absolute inset-0" data-name="Vector" data-node-id="4749:13693">
          <img alt="" className="block max-w-none size-full" src={imgVector7} />
        </div>
        <div className="absolute inset-[28.13%_12.5%_21.88%_15.63%]" data-name="Vector" data-node-id="4749:13694">
          <div className="absolute inset-[-6.25%_-4.35%]">
            <img alt="" className="block max-w-none size-full" src={imgVector8} />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={className} data-name="Format=Outline, Weight=Regular" data-node-id="4749:13674">
      <div className="absolute inset-[25%_9.37%_18.75%_12.5%]" data-name="Vector" data-node-id="4749:13686">
        <img alt="" className="block max-w-none size-full" src={imgVector9} />
      </div>
    </div>
  );
}

type MoleculeSearchFilterProps = {
  className?: string;
};

function MoleculeSearchFilter({ className }: MoleculeSearchFilterProps) {
  return (
    <div className={className} data-name="Molecule-Search-Filter" data-node-id="7479:19398">
      <div className="box-border content-stretch flex flex-[1_0_0] flex-col gap-[var(--spacing-02,8px)] items-start min-h-px min-w-px p-[var(--spacing-00,0px)] relative shrink-0" data-name="Pesquisa" data-node-id="7479:19399">
        <div className="border border-[var(--text-field\/default\/atom-textfield-stroke-default,#d1d1d1)] border-solid box-border content-stretch flex h-[48px] items-center justify-between px-[var(--spacing-04,16px)] py-[var(--spacing-03,12px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0 w-full" data-name="Input-Area" data-node-id="I7479:19399;7187:7831">
          <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative shrink-0" data-name="Area-Icon-Text" data-node-id="I7479:19399;7187:7832">
            <MagnifyingGlass weight="Bold" className="relative shrink-0 size-[16px]" />
            <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[14px] text-[color:var(--text-field\/default\/atom-textfield-content-default,#888888)]" data-node-id="I7479:19399;7187:7834">
              Placeholder
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

type SelectFieldProps = {
  className?: string;
  helperText?: string;
  showDrop?: boolean;
  showObrigatorio?: boolean;
  showLabel?: boolean;
  showHelperText?: boolean;
  placeholder?: string;
  label?: string;
  showIconLeft?: boolean;
  type?: "Select";
  status?: "Default" | "Disable" | "Selected" | "Active";
  size?: "Medium";
};

function SelectField({ className, helperText = "Helper text", showDrop = true, showObrigatorio = true, showLabel = true, showHelperText = true, placeholder = "Placeholder", label = "Label", showIconLeft = false, type = "Select", status = "Default", size = "Medium" }: SelectFieldProps) {
  return (
    <div className={className} data-name="Type=Select, Status=Default, Size=Medium" data-node-id="7479:31960">
      {showLabel && (
        <div className="box-border content-stretch flex gap-[var(--spacing-01,4px)] items-start p-[var(--spacing-00,0px)] relative shrink-0 w-full" data-name="Title" data-node-id="7479:31974">
          <p className="font-['Poppins:Medium',sans-serif] leading-[16px] not-italic relative shrink-0 text-[16px] text-[color:var(--select\/core\/atom-select-label,#6d6d6d)]" data-node-id="7479:31975">
            {label}
          </p>
          {showObrigatorio && (
            <div className="relative shrink-0 size-[12px]" data-name="Asterisk" data-node-id="7479:31976">
              <div className="absolute inset-[10.94%_14.06%]" data-name="Vector" data-node-id="I7479:31976;8899:3951">
                <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 85, 85, 1)" } as React.CSSProperties}>
                  <img alt="" className="block max-w-none size-full" src={img6} />
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      <button className="border border-[var(--select\/default\/atom-select-stroke-default,#d1d1d1)] border-solid box-border content-stretch cursor-pointer flex gap-[var(--spacing-02,8px)] items-center overflow-visible p-[var(--spacing-04,16px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0 w-full" data-name="Input area" data-node-id="7479:31977">
        <div className="box-border content-stretch flex flex-[1_0_0] gap-[var(--spacing-02,8px)] items-center min-h-px min-w-px p-[var(--spacing-00,0px)] relative shrink-0" data-name="Icont-Texto" data-node-id="7479:31978">
          {showIconLeft && (
            <div className="relative shrink-0 size-[16px]" data-name="MagnifyingGlass" data-node-id="7479:31979">
              <div className="absolute inset-[7.73%_7.79%_7.79%_7.73%]" data-name="Vector" data-node-id="I7479:31979;8899:47228">
                <div className="absolute inset-0" style={{ "--fill-0": "rgba(136, 136, 136, 1)" } as React.CSSProperties}>
                  <img alt="" className="block max-w-none size-full" src={img7} />
                </div>
              </div>
            </div>
          )}
          <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[14px] text-[color:var(--select\/default\/atom-select-content-default,#888888)]" data-node-id="7479:31980">
            {placeholder}
          </p>
        </div>
        {showDrop && (
          <div className="box-border content-stretch flex gap-[var(--spacing-00,0px)] items-center p-[var(--spacing-00,0px)] relative shrink-0" data-name="Botão" data-node-id="7479:31981">
            {showDrop && (
              <div className="relative shrink-0 size-[16px]" data-name="CaretDown" data-node-id="7479:31982">
                <div className="absolute inset-[34.37%_15.62%_28.12%_15.62%]" data-name="Vector" data-node-id="I7479:31982;8899:79545">
                  <div className="absolute inset-0" style={{ "--fill-0": "rgba(136, 136, 136, 1)" } as React.CSSProperties}>
                    <img alt="" className="block max-w-none size-full" src={img8} />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </button>
      {showHelperText && (
        <div className="box-border content-stretch flex flex-col gap-[var(--spacing-00,0px)] items-start p-[var(--spacing-00,0px)] relative shrink-0 w-full" data-name="Help" data-node-id="7479:31983">
          <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[14px] text-[color:var(--select\/default\/atom-select-helpertext-default,#888888)] w-full whitespace-pre-wrap" data-node-id="7479:31984">
            {helperText}
          </p>
        </div>
      )}
    </div>
  );
}

type CadastroDePeriodicidadeProps = {
  className?: string;
  variant?: "Default" | "Variant3";
};

function CadastroDePeriodicidade({ className, variant = "Default" }: CadastroDePeriodicidadeProps) {
  return (
    <div className={className} data-name="Variant=Default" data-node-id="8729:22389">
      <div className="content-stretch flex flex-col gap-[var(--spacing-02,8px)] items-start relative shrink-0 w-full z-[4]" data-name="Container" data-node-id="8729:22390">
        <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-[329px]" data-name="Title" data-node-id="8729:22391">
          <p className="font-['Poppins:Medium',sans-serif] leading-none not-italic relative shrink-0 text-[16px] text-[color:var(--neutro\/grey-400,#888888)]" data-node-id="8729:22392">
            Período de exigência
          </p>
        </div>
        <div className="content-stretch flex gap-[var(--spacing-06,32px)] items-start relative shrink-0 w-full" data-name="Container" data-node-id="8729:22394">
          <div className="bg-[var(--checkbox-field\/selected\/atom-checkbox-field-background-selected,#ffffff)] border border-[var(--checkbox-field\/selected\/atom-checkbox-field-stroke-selected,#ff9137)] border-dashed box-border content-stretch flex flex-[1_0_0] items-center justify-between min-h-px min-w-px p-[var(--spacing-04,16px)] relative rounded-[var(--spacing-01,4px)] shrink-0" data-name="Check-Field" data-node-id="8729:22395">
            <div className="box-border content-stretch flex gap-[var(--spacing-02,8px)] items-start p-[var(--spacing-00,0px)] relative shrink-0" data-name="Option" data-node-id="I8729:22395;8729:22368">
              <div className="relative shrink-0 size-[16px]" data-name="Format=Outline, Weight=Regular" data-node-id="I8729:22395;8729:22369">
                <div className="absolute inset-[6.25%_12.5%_12.5%_12.5%]" data-name="Vector" data-node-id="I8729:22395;8729:22369;8899:20981">
                  <div className="absolute inset-0" style={{ "--fill-0": "rgba(109, 109, 109, 1)" } as React.CSSProperties}>
                    <img alt="" className="block max-w-none size-full" src={img9} />
                  </div>
                </div>
              </div>
              <div className="box-border content-stretch flex flex-col gap-[var(--spacing-02,8px)] items-start justify-center not-italic p-[var(--spacing-00,0px)] relative shrink-0" data-name="Text" data-node-id="I8729:22395;8729:22370">
                <p className="font-['Poppins:Medium',sans-serif] leading-[14px] relative shrink-0 text-[14px] text-[color:var(--checkbox-field\/core\/content\/atom-checkbox-field-content,#6d6d6d)]" data-node-id="I8729:22395;8729:22371">
                  No momento
                </p>
                <p className="font-['Poppins:Regular',sans-serif] leading-[12px] relative shrink-0 text-[12px] text-[color:var(--checkbox-field\/core\/text\/atom-checkbox-field-text,#b0b0b0)]" data-node-id="I8729:22395;8729:22372">
                  Cobrado novamente ao chegar na data de seu vencimento
                </p>
              </div>
            </div>
            <RadioButton option="Active" className="box-border content-stretch cursor-pointer flex gap-[24px] items-start overflow-visible p-0 relative shrink-0" />
          </div>
          <button className="bg-[var(--checkbox-field\/default\/atom-checkbox-field-background-default,#ffffff)] border border-[var(--checkbox-field\/default\/atom-checkbox-field-stroke-default,#b0b0b0)] border-dashed box-border content-stretch cursor-pointer flex flex-[1_0_0] items-center justify-between min-h-px min-w-px overflow-visible p-[var(--spacing-04,16px)] relative rounded-[var(--spacing-01,4px)] shrink-0" data-name="Check-Field" data-node-id="8729:22396">
            <div className="box-border content-stretch flex gap-[var(--spacing-02,8px)] items-start p-[var(--spacing-00,0px)] relative shrink-0" data-name="Option" data-node-id="I8729:22396;8729:22354">
              <div className="relative shrink-0 size-[16px]" data-name="Format=Outline, Weight=Regular" data-node-id="I8729:22396;8729:22355">
                <div className="absolute inset-[9.375%]" data-name="Vector" data-node-id="I8729:22396;8729:22355;8899:43429">
                  <div className="absolute inset-0" style={{ "--fill-0": "rgba(109, 109, 109, 1)" } as React.CSSProperties}>
                    <img alt="" className="block max-w-none size-full" src={img10} />
                  </div>
                </div>
              </div>
              <div className="box-border content-stretch flex flex-col gap-[var(--spacing-02,8px)] items-start justify-center not-italic p-[var(--spacing-00,0px)] relative shrink-0" data-name="Text" data-node-id="I8729:22396;8729:22356">
                <p className="font-['Poppins:Medium',sans-serif] leading-[14px] relative shrink-0 text-[14px] text-[color:var(--checkbox-field\/core\/content\/atom-checkbox-field-content,#6d6d6d)]" data-node-id="I8729:22396;8729:22357">
                  Exigência única
                </p>
                <p className="font-['Poppins:Regular',sans-serif] leading-[12px] relative shrink-0 text-[12px] text-[color:var(--checkbox-field\/core\/text\/atom-checkbox-field-text,#b0b0b0)]" data-node-id="I8729:22396;8729:22358">
                  Só é cobrado uma única vez
                </p>
              </div>
            </div>
            <RadioButton className="content-stretch flex gap-[24px] items-start relative shrink-0" />
          </button>
        </div>
      </div>
      <div className="content-stretch flex gap-[32px] isolate items-start relative shrink-0 w-full z-[3]" data-node-id="8753:50321">
        <div className="content-stretch flex flex-[1_0_0] flex-col isolate items-start min-h-px min-w-px relative shrink-0 z-[2]" data-name="Ciclo" data-node-id="8749:49956">
          <SelectField showHelperText={false} placeholder="Selecione" label="Ciclo de cobrança" className="relative shrink-0 w-full z-[1]" />
        </div>
        <div className="box-border content-stretch flex flex-[1_0_0] flex-col gap-[var(--spacing-02,8px)] items-start min-h-px min-w-px p-[var(--spacing-00,0px)] relative shrink-0 z-[1]" data-name="Counter" data-node-id="8752:50133">
          <div className="box-border content-stretch flex gap-[var(--corner-radius01,4px)] items-start p-[var(--spacing-00,0px)] relative shrink-0 w-full" data-name="Count-Title" data-node-id="I8752:50133;6756:60">
            <p className="font-['Poppins:Medium',sans-serif] leading-[16px] not-italic relative shrink-0 text-[16px] text-[color:var(--counter\/atom-counter-text,#888888)]" data-node-id="I8752:50133;6756:61">
              Repetir a cada
            </p>
            <Asterisk className="relative shrink-0 size-[12px]" />
          </div>
          <CountInputArea className="border border-[var(--counter\/atom-counter-stroke,#d1d1d1)] border-solid box-border content-stretch flex h-[48px] items-center justify-between px-[var(--spacing-00,0px)] py-[var(--spacing-03,12px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0 w-full" />
        </div>
      </div>
      <MomentoDeExigencia className="content-stretch flex flex-col items-start relative shrink-0 w-full z-[2]" />
      <TextField showIconRight={false} showHelperText={false} placeholder="Inserir a fundamentação" label="Fundamentação da periodicidade" className="box-border content-stretch flex flex-col gap-[var(--spacing-02,8px)] items-start p-[var(--spacing-00,0px)] relative shrink-0 w-full z-[1]" />
    </div>
  );
}

type ButtonVoltarProps = {
  className?: string;
  tooltip?: "Default" | "Ativo";
};

function ButtonVoltar({ className, tooltip = "Default" }: ButtonVoltarProps) {
  return (
    <div className={className} data-name="Tooltip=Default" data-node-id="4824:9788">
      <div className="border border-[var(--buttons\/tertiary\/default\/atom-button-tertiary-stroke-default,#d1d1d1)] border-solid relative rounded-[var(--corner-radius-02,8px)] shrink-0" data-name="Button" data-node-id="4824:9789">
        <div className="box-border content-stretch flex gap-[var(--spacing-02,8px)] items-start overflow-clip p-[var(--spacing-03,12px)] relative rounded-[inherit]">
          <div className="relative shrink-0 size-[16px]" data-name="Format=Outline, Weight=Regular" data-node-id="I4824:9789;3968:4164">
            <div className="absolute inset-[18.75%_12.5%]" data-name="Vector" data-node-id="I4824:9789;3968:4164;8899:76065">
              <div className="absolute inset-0" style={{ "--fill-0": "rgba(109, 109, 109, 1)" } as React.CSSProperties}>
                <img alt="" className="block max-w-none size-full" src={img11} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type CaretRightProps = {
  className?: string;
  format?: "Outline";
  weight?: "Bold";
};

function CaretRight({ className, format = "Outline", weight = "Bold" }: CaretRightProps) {
  return (
    <div className={className} data-name="Format=Outline, Weight=Bold" data-node-id="566:3900">
      <div className="absolute inset-[14.05%_26.55%_14.06%_32.8%]" data-name="Vector" data-node-id="566:3912">
        <img alt="" className="block max-w-none size-full" src={imgVector10} />
      </div>
    </div>
  );
}

type ItemBreadCrumbProps = {
  className?: string;
  type?: "Home" | "Option";
  state?: "Default" | "Hover" | "Selected";
};

function ItemBreadCrumb({ className, type = "Home", state = "Default" }: ItemBreadCrumbProps) {
  return (
    <div className={className} data-name="Type=Home, State=Default" data-node-id="7080:17448">
      <div className="relative shrink-0 size-[16px]" data-name="House" data-node-id="7080:17453">
        <div className="absolute inset-[9.38%_12.5%_12.5%_12.5%]" data-name="Vector" data-node-id="I7080:17453;8899:10828">
          <div className="absolute inset-0" style={{ "--fill-0": "rgba(136, 136, 136, 1)" } as React.CSSProperties}>
            <img alt="" className="block max-w-none size-full" src={img12} />
          </div>
        </div>
      </div>
      <p className="font-['Poppins:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[16px] text-[color:var(--bread-crumb\/home\/default\/atom-breadcrumb-home-content-default,#888888)]" data-node-id="7080:17454">
        Home
      </p>
    </div>
  );
}

type ItemBreadCrumb1Props = {
  className?: string;
  tipo?: "Home" | "Selected" | "Option" | "OptionHover" | "HomeHover";
};

function ItemBreadCrumb1({ className, tipo = "Home" }: ItemBreadCrumb1Props) {
  if (tipo === "Option") {
    return (
      <div className={className} data-name="Tipo=Option" data-node-id="566:3932">
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0" data-name="Seta" data-node-id="566:3940">
          <div className="relative shrink-0 size-[16px]" data-name="CaretRight" data-node-id="566:3941">
            <div className="absolute inset-[14.05%_26.55%_14.06%_32.8%]" data-name="Vector" data-node-id="I566:3941;8899:79844">
              <div className="absolute inset-0" style={{ "--fill-0": "rgba(136, 136, 136, 1)" } as React.CSSProperties}>
                <img alt="" className="block max-w-none size-full" src={img13} />
              </div>
            </div>
          </div>
        </div>
        <p className="font-['Poppins:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[16px] text-[color:var(--neutro\/grey-400,#888888)]" data-node-id="566:3942">
          Nome
        </p>
      </div>
    );
  }
  if (tipo === "Selected") {
    return (
      <div className={className} data-name="Tipo=Selected" data-node-id="566:3934">
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0" data-name="Seta" data-node-id="566:3947">
          <div className="relative shrink-0 size-[16px]" data-name="CaretRight" data-node-id="566:3948">
            <div className="absolute inset-[14.05%_26.55%_14.06%_32.8%]" data-name="Vector" data-node-id="I566:3948;8899:79844">
              <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 145, 55, 1)" } as React.CSSProperties}>
                <img alt="" className="block max-w-none size-full" src={img14} />
              </div>
            </div>
          </div>
        </div>
        <p className="font-['Poppins:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[16px] text-[color:var(--component,#ff9137)]" data-node-id="566:3949">
          Nome
        </p>
      </div>
    );
  }
  return (
    <div className={className} data-name="Tipo=Home" data-node-id="566:3930">
      <div className="relative shrink-0 size-[16px]" data-name="House" data-node-id="566:3935">
        <div className="absolute inset-[9.38%_12.5%_12.5%_12.5%]" data-name="Vector" data-node-id="I566:3935;8899:10828">
          <div className="absolute inset-0" style={{ "--fill-0": "rgba(136, 136, 136, 1)" } as React.CSSProperties}>
            <img alt="" className="block max-w-none size-full" src={img15} />
          </div>
        </div>
      </div>
      <p className="font-['Poppins:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[16px] text-[color:var(--neutro\/grey-400,#888888)]" data-node-id="566:3936">
        Home
      </p>
    </div>
  );
}

type BreadCrumbProps = {
  className?: string;
  count?: "03";
};

function BreadCrumb({ className, count = "03" }: BreadCrumbProps) {
  return (
    <div className={className} data-name="Count=03" data-node-id="566:3953">
      <ItemBreadCrumb1 className="content-stretch flex gap-[var(--borner-radius-02,8px)] items-center relative shrink-0" />
      <ItemBreadCrumb1 tipo="Option" className="content-stretch flex gap-[var(--borner-radius-02,8px)] items-center relative shrink-0" />
      <ItemBreadCrumb1 tipo="Selected" className="content-stretch flex gap-[var(--borner-radius-02,8px)] items-center relative shrink-0" />
    </div>
  );
}

type HeaaderProps = {
  className?: string;
  showBreadCrumb?: boolean;
  estilo?: "BreadCrumb";
};

function Heaader({ className, showBreadCrumb = false, estilo = "BreadCrumb" }: HeaaderProps) {
  return (
    <div className={className} data-name="Estilo=BreadCrumb" data-node-id="1016:5869">
      <div className="content-stretch flex gap-[589px] items-center justify-end relative shrink-0 w-full" data-name="Container" data-node-id="1016:5887">
        {showBreadCrumb && <BreadCrumb className="content-stretch flex flex-[1_0_0] gap-[var(--borner-radius-02,8px)] items-center min-h-px min-w-px relative shrink-0" />}
        <div className="bg-[var(--neutro\/light-50,#f6f6f6)] box-border content-stretch flex items-center justify-between px-[16px] py-[8px] relative rounded-[var(--borner-radius-02,8px)] shrink-0 w-[278px]" data-name="Perfil" data-node-id="1016:5889">
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Profile container" data-node-id="1016:5890">
            <div className="relative rounded-[24px] shrink-0 size-[32px]" data-name="Profile image" data-node-id="1016:5891">
              <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[24px] size-full" src={imgProfileImage} />
            </div>
            <p className="font-['Poppins:Medium',sans-serif] leading-[16px] not-italic relative shrink-0 text-[16px] text-[color:var(--neutro\/grey-400,#888888)]" data-node-id="1016:5892">
              Gabriel dos Santos
            </p>
          </div>
          <div className="h-[16px] relative shrink-0 w-[17px]" data-name="Dropdown container" data-node-id="1016:5893">
            <img alt="" className="block max-w-none size-full" src={imgDropdownContainer} />
          </div>
        </div>
      </div>
    </div>
  );
}

type FooterProps = {
  className?: string;
  variation?: "Collapse" | "Expanded" | "CollapseHover";
};

function Footer({ className, variation = "Collapse" }: FooterProps) {
  if (variation === "Collapse") {
    return (
      <div className={className} data-name="Variation=Collapse" data-node-id="7080:15755">
        <div className="box-border content-stretch flex gap-[var(--spacing-00,0px)] items-center justify-center p-[var(--spacing-00,0px)] relative shrink-0" data-name="Chevron" data-node-id="7080:15762">
          <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]">
            <div className="flex-none rotate-[270deg]">
              <div className="relative size-[24px]" data-name="CaretDoubleDown" data-node-id="7080:15763">
                <div className="absolute inset-[18.75%_15.62%_12.5%_15.62%]" data-name="Vector" data-node-id="I7080:15763;8899:79345">
                  <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 145, 55, 1)" } as React.CSSProperties}>
                    <img alt="" className="block max-w-none size-full" src={img16} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={className} data-name="Variation=Expanded" data-node-id="7080:15754">
      <div className="box-border content-stretch flex flex-[1_0_0] gap-[var(--spacing-01,4px)] items-center min-h-px min-w-px p-[var(--spacing-00,0px)] relative shrink-0" data-name="Copy" data-node-id="7080:15757">
        <div className="relative shrink-0 size-[16px]" data-name="Copyright" data-node-id="7080:15758">
          <div className="absolute inset-[9.375%]" data-name="Vector" data-node-id="I7080:15758;8899:14837">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(209, 209, 209, 1)" } as React.CSSProperties}>
              <img alt="" className="block max-w-none size-full" src={img17} />
            </div>
          </div>
        </div>
        <p className="flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[14px] min-h-px min-w-px not-italic relative shrink-0 text-[14px] text-[color:var(--menu-bancodoc\/atom-menu-color-text-footer,#d1d1d1)] whitespace-pre-wrap" data-node-id="7080:15759">
          Bancodoc 2024
        </p>
      </div>
      <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0" data-name="Chevron" data-node-id="7080:15760">
        <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]">
          <div className="flex-none rotate-[90deg]">
            <div className="relative size-[24px]" data-name="CaretDoubleDown" data-node-id="7080:15761">
              <div className="absolute inset-[18.75%_15.62%_12.5%_15.62%]" data-name="Vector" data-node-id="I7080:15761;8899:79345">
                <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 145, 55, 1)" } as React.CSSProperties}>
                  <img alt="" className="block max-w-none size-full" src={img16} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type QuestionProps = {
  className?: string;
  format?: "Outline" | "Stroke";
  weight?: "Bold" | "Duotone" | "Fill" | "Light" | "Regular" | "Thin";
};

function Question({ className, format = "Outline", weight = "Regular" }: QuestionProps) {
  return (
    <div className={className} data-name="Format=Outline, Weight=Regular" data-node-id="7080:15103">
      <div className="absolute inset-[9.375%]" data-name="Vector" data-node-id="7080:15115">
        <img alt="" className="block max-w-none size-full" src={imgVector11} />
      </div>
    </div>
  );
}

type TreeStructureProps = {
  className?: string;
  format?: "Outline" | "Stroke";
  weight?: "Bold" | "Duotone" | "Fill" | "Light" | "Regular" | "Thin";
};

function TreeStructure({ className, format = "Outline", weight = "Regular" }: TreeStructureProps) {
  return (
    <div className={className} data-name="Format=Outline, Weight=Regular" data-node-id="7080:15048">
      <div className="absolute inset-[12.5%_12.5%_12.5%_3.13%]" data-name="Vector" data-node-id="7080:15060">
        <img alt="" className="block max-w-none size-full" src={imgVector12} />
      </div>
    </div>
  );
}

type ChatTextProps = {
  className?: string;
  format?: "Outline" | "Stroke";
  weight?: "Bold" | "Duotone" | "Fill" | "Light" | "Regular" | "Thin";
};

function ChatText({ className, format = "Outline", weight = "Regular" }: ChatTextProps) {
  return (
    <div className={className} data-name="Format=Outline, Weight=Regular" data-node-id="7080:15005">
      <div className="absolute inset-[18.75%_9.38%_6.25%_9.38%]" data-name="Vector" data-node-id="7080:15017">
        <img alt="" className="block max-w-none size-full" src={imgVector13} />
      </div>
    </div>
  );
}

type ExportProps = {
  className?: string;
  format?: "Outline" | "Stroke";
  weight?: "Bold" | "Duotone" | "Fill" | "Light" | "Regular" | "Thin";
};

function Export({ className, format = "Outline", weight = "Regular" }: ExportProps) {
  return (
    <div className={className} data-name="Format=Outline, Weight=Regular" data-node-id="7080:14962">
      <div className="absolute inset-[6.25%_15.63%_12.5%_15.63%]" data-name="Vector" data-node-id="7080:14974">
        <img alt="" className="block max-w-none size-full" src={imgVector14} />
      </div>
    </div>
  );
}

type FoldersProps = {
  className?: string;
  format?: "Outline" | "Stroke";
  weight?: "Bold" | "Duotone" | "Fill" | "Light" | "Regular" | "Thin";
};

function Folders({ className, format = "Outline", weight = "Regular" }: FoldersProps) {
  return (
    <div className={className} data-name="Format=Outline, Weight=Regular" data-node-id="566:1801">
      <div className="absolute inset-[15.63%_6.25%_15.63%_9.38%]" data-name="Vector" data-node-id="566:1813">
        <img alt="" className="block max-w-none size-full" src={imgVector15} />
      </div>
    </div>
  );
}

type MoneyProps = {
  className?: string;
  format?: "Outline" | "Stroke";
  weight?: "Bold" | "Duotone" | "Fill" | "Light" | "Regular" | "Thin";
};

function Money({ className, format = "Outline", weight = "Regular" }: MoneyProps) {
  return (
    <div className={className} data-name="Format=Outline, Weight=Regular" data-node-id="7080:14900">
      <div className="absolute inset-[21.88%_3.13%]" data-name="Vector" data-node-id="7080:14912">
        <img alt="" className="block max-w-none size-full" src={imgVector16} />
      </div>
    </div>
  );
}

type FileTextProps = {
  className?: string;
  format?: "Outline" | "Stroke";
  weight?: "Bold" | "Duotone" | "Fill" | "Light" | "Regular" | "Thin";
};

function FileText({ className, format = "Outline", weight = "Regular" }: FileTextProps) {
  return (
    <div className={className} data-name="Format=Outline, Weight=Regular" data-node-id="566:1702">
      <div className="absolute inset-[9.38%_15.63%]" data-name="Vector" data-node-id="566:1714">
        <img alt="" className="block max-w-none size-full" src={imgVector17} />
      </div>
    </div>
  );
}

type BuildingOfficeProps = {
  className?: string;
  format?: "Outline" | "Stroke";
  weight?: "Regular" | "Thin" | "Light" | "Bold" | "Fill" | "Duotone";
};

function BuildingOffice({ className, format = "Outline", weight = "Regular" }: BuildingOfficeProps) {
  return (
    <div className={className} data-name="Format=Outline, Weight=Regular" data-node-id="1640:22703">
      <div className="absolute bottom-[12.5%] left-[6.25%] right-0 top-[12.5%]" data-name="Vector" data-node-id="1640:22715">
        <img alt="" className="block max-w-none size-full" src={imgVector18} />
      </div>
    </div>
  );
}

type PackageProps = {
  className?: string;
  format?: "Outline" | "Stroke";
  weight?: "Bold" | "Duotone" | "Fill" | "Light" | "Regular" | "Thin";
};

function Package({ className, format = "Outline", weight = "Regular" }: PackageProps) {
  return (
    <div className={className} data-name="Format=Outline, Weight=Regular" data-node-id="7080:14852">
      <div className="absolute inset-[6.26%_9.38%]" data-name="Vector" data-node-id="7080:14864">
        <img alt="" className="block max-w-none size-full" src={imgVector19} />
      </div>
    </div>
  );
}

type GearProps = {
  className?: string;
  format?: "Outline" | "Stroke";
  weight?: "Regular" | "Thin" | "Light" | "Bold" | "Fill" | "Duotone";
};

function Gear({ className, format = "Outline", weight = "Regular" }: GearProps) {
  return (
    <div className={className} data-name="Format=Outline, Weight=Regular" data-node-id="1595:18380">
      <div className="absolute inset-[9.13%_9.11%_9.11%_9.13%]" data-name="Vector" data-node-id="1595:18392">
        <img alt="" className="block max-w-none size-full" src={imgVector20} />
      </div>
    </div>
  );
}

type NavigationSearchProps = {
  className?: string;
  search?: "Default" | "Hover";
};

function NavigationSearch({ className, search = "Default" }: NavigationSearchProps) {
  return (
    <div className={className} data-name="Search=Default" data-node-id="7080:15772">
      <div className="box-border content-stretch flex flex-col gap-[var(--spacing-02,8px)] items-start p-[var(--spacing-00,0px)] relative shrink-0" data-name="Navigation-Search" data-node-id="7080:15775">
        <div className="border border-[var(--text-field\/default\/atom-textfield-stroke-default,#d1d1d1)] border-solid box-border content-stretch flex gap-[8px] h-[48px] items-center px-[var(--spacing-04,16px)] py-[var(--spacing-03,12px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0" data-name="Input-Area" data-node-id="I7080:15775;7187:7831">
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Area-Icon-Text" data-node-id="I7080:15775;7187:7832">
            <MagnifyingGlass weight="Bold" className="relative shrink-0 size-[16px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

type SwitchButtonProps = {
  className?: string;
  state?: "Default" | "Active";
};

function SwitchButton({ className, state = "Default" }: SwitchButtonProps) {
  if (state === "Active") {
    return (
      <button className={className} data-name="State=Active" data-node-id="7080:14707">
        <div className="absolute bg-[var(--buttons\/switch\/active\/new-group\/atom-switchbt-background-active,#ff7e24)] bottom-[0.15%] box-border content-stretch flex gap-[var(--spacing-01,4px)] items-center justify-end left-0 p-[2px] right-0 rounded-[var(--corner-radius-03,16px)] top-[0.15%]" data-name="Toggle" data-node-id="7080:14712">
          <div className="bg-[var(--buttons\/switch\/active\/new-group\/atom-switchbt-content-active,#ffffff)] rounded-[var(--corner-radius-05,32px)] shrink-0 size-[16px]" data-name="Circle" data-node-id="7080:14713" />
        </div>
      </button>
    );
  }
  return (
    <button className={className} data-name="State=Default" data-node-id="7080:14706">
      <div className="absolute bg-[var(--buttons\/switch\/default\/atom-switchbt-background-default,#ffffff)] border border-[var(--buttons\/switch\/default\/atom-switchbt-stroke-default,#888888)] border-solid box-border content-stretch flex gap-[var(--spacing-01,4px)] h-[20px] items-center left-0 p-[2px] rounded-[var(--corner-radius-03,16px)] top-1/2 translate-y-[-50%] w-[38px]" data-name="Toggle" data-node-id="7080:14710">
        <div className="bg-[var(--buttons\/switch\/default\/atom-switchbt-content-default,#888888)] rounded-[var(--corner-radius-05,32px)] shrink-0 size-[16px]" data-name="Circle" data-node-id="7080:14711" />
      </div>
    </button>
  );
}

type ModeProps = {
  className?: string;
  status?: "Light" | "LightHover";
  type?: "Text" | "Icon";
};

function Mode({ className, status = "Light", type = "Text" }: ModeProps) {
  const moon1 = (
    <div className="relative shrink-0 size-[16px]" data-name="moon 1">
      <img alt="" className="block max-w-none size-full" src={imgCircle} />
    </div>
  );
  if (status === "Light" && type === "Icon") {
    return (
      <div className={className} data-name="Status=Light, Type=Icon" data-node-id="7080:14723">
        <div className="box-border content-stretch flex gap-[var(--spacing-02,8px)] items-start px-[var(--spacing-00,0px)] py-0 relative shrink-0" data-name="Text" data-node-id="7080:14740">
          {moon1}
        </div>
      </div>
    );
  }
  return (
    <div className={className} data-name="Status=Light, Type=Text" data-node-id="7080:14721">
      <div className="box-border content-stretch flex gap-[var(--spacing-02,8px)] items-start px-[var(--spacing-00,0px)] py-0 relative shrink-0" data-name="Text" data-node-id="7080:14727">
        {moon1}
        <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[14px] text-[color:var(--neutral\/n-light-0,#ffffff)]" data-node-id="7080:14731">
          Dark mode
        </p>
      </div>
      <SwitchButton state="Active" className="block cursor-pointer h-[20.06px] overflow-visible relative shrink-0 w-[38px]" />
    </div>
  );
}

type LogoProps = {
  className?: string;
  cor?: "Laranja" | "Laranja-Cinza";
  tipo?: "Completa" | "Icon";
};

function Logo({ className, cor = "Laranja-Cinza", tipo = "Completa" }: LogoProps) {
  if (cor === "Laranja" && tipo === "Icon") {
    return (
      <div className={className} data-name="Cor=Laranja, Tipo=Icon" data-node-id="7080:14615">
        <div className="absolute inset-[72.9%_83.42%_27.07%_16.54%]" data-name="Vector" data-node-id="7080:14680">
          <img alt="" className="block max-w-none size-full" src={imgVector21} />
        </div>
        <div className="absolute inset-[30.02%_8.33%_8.24%_16.56%]" data-name="Vector" data-node-id="7080:14681">
          <img alt="" className="block max-w-none size-full" src={imgVector22} />
        </div>
        <div className="absolute inset-[8.24%_14.1%_31.56%_8.33%]" data-name="Vector" data-node-id="7080:14682">
          <img alt="" className="block max-w-none size-full" src={imgVector23} />
        </div>
        <div className="absolute inset-[72.8%_83.43%_27.07%_16.38%]" data-name="Vector" data-node-id="7080:14683">
          <img alt="" className="block max-w-none size-full" src={imgVector24} />
        </div>
      </div>
    );
  }
  return (
    <div className={className} data-name="Cor=Laranja-Cinza, Tipo=Completa" data-node-id="7080:14611">
      <div className="absolute inset-[10.65%_1.51%_9.66%_2.05%]" data-name="Content" data-node-id="7080:14630">
        <img alt="" className="block max-w-none size-full" src={imgContent} />
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <div className="bg-[var(--neutro\/light-50,#f6f6f6)] content-stretch flex items-start relative rounded-[var(--spacing-02,8px)] size-full" data-name="1 - Identificação" data-node-id="8720:20582">
      <div className="box-border content-stretch flex flex-col gap-[var(--spacing-00,0px)] items-start p-[var(--spacing-00,0px)] relative self-stretch shrink-0 w-[80px]" data-name="Sidebar menu" data-node-id="8720:20583">
        <div className="bg-[var(--background\/atom-menu-color-background,#061026)] box-border content-stretch flex flex-[1_0_0] flex-col gap-[var(--spacing-05,24px)] items-start min-h-px min-w-px px-[var(--spacing-00,0px)] py-[var(--spacing-05,24px)] relative shrink-0 w-full" data-name="Main" data-node-id="I8720:20583;3785:29626">
          <div className="box-border content-stretch flex h-[50.51px] items-center px-[16px] py-0 relative shrink-0 w-full" data-name="Main-Logo" data-node-id="I8720:20583;3785:29627">
            <Logo cor="Laranja" tipo="Icon" className="h-[48.512px] overflow-clip relative shrink-0 w-[48px]" />
          </div>
          <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[24px] py-0 relative shrink-0 w-full" data-name="Main-Divider" data-node-id="I8720:20583;3785:29629">
            <div className="bg-[var(--menu-bancodoc\/atom-menu-color-divider-primary,#ff9137)] h-px rounded-[2px] shrink-0 w-full" data-name="Divider-Line" data-node-id="I8720:20583;3785:29630" />
          </div>
          <div className="content-stretch flex gap-[10px] h-[20px] items-center justify-center relative shrink-0 w-full" data-name="Light-mode" data-node-id="I8720:20583;8935:4456">
            <Mode type="Icon" className="box-border content-stretch cursor-pointer flex gap-[10px] items-center overflow-visible p-[var(--spacing-02,8px)] relative shrink-0" />
          </div>
          <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[24px] py-0 relative shrink-0 w-full" data-name="Main-Divider" data-node-id="I8720:20583;8930:4340">
            <div className="border border-[#888888] border-dashed h-px rounded-[2px] shrink-0 w-full" data-name="Divider-Line" data-node-id="I8720:20583;8930:4341" />
          </div>
          <div className="box-border content-stretch flex flex-col gap-[32px] h-[1083px] items-center px-[24px] py-0 relative shrink-0 w-full" data-name="Main-Navigation" data-node-id="I8720:20583;3785:29631">
            <NavigationSearch className="box-border content-stretch cursor-pointer flex flex-col items-start overflow-visible p-0 relative shrink-0" />
            <div className="box-border content-stretch flex flex-col gap-[22px] items-start px-0 py-[6px] relative shrink-0 w-full" data-name="Navigation-Fixed" data-node-id="I8720:20583;7615:3239">
              <div className="box-border content-stretch flex gap-[var(--spacing-02,8px)] items-center p-[var(--spacing-00,0px)] relative shrink-0 w-full" data-name="Fixed-Divider" data-node-id="I8720:20583;7615:3240">
                <div className="flex-[1_0_0] h-0 min-h-px min-w-px relative shrink-0" data-name="Dash Line" data-node-id="I8720:20583;7615:3240;7615:1536">
                  <div className="absolute bottom-0 left-0 right-0 top-[-1px]" style={{ "--stroke-0": "rgba(136, 136, 136, 1)" } as React.CSSProperties}>
                    <img alt="" className="block max-w-none size-full" src={img18} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Fixed-Options" data-node-id="I8720:20583;7615:3241">
                <div className="box-border content-stretch flex gap-[var(--spacing-00,0px)] items-center p-[var(--spacing-02,8px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0" data-name="Link" data-node-id="I8720:20583;7615:3242">
                  <Gear className="relative shrink-0 size-[16px]" />
                </div>
                <div className="box-border content-stretch flex gap-[var(--spacing-00,0px)] items-center p-[var(--spacing-02,8px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0" data-name="Link" data-node-id="I8720:20583;7615:3243">
                  <Package className="relative shrink-0 size-[16px]" />
                </div>
                <div className="box-border content-stretch flex gap-[var(--spacing-00,0px)] items-center p-[var(--spacing-02,8px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0" data-name="Link" data-node-id="I8720:20583;7615:3244">
                  <BuildingOffice className="relative shrink-0 size-[16px]" />
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[22px] items-start relative shrink-0 w-full" data-name="Navigation-Monitoramento" data-node-id="I8720:20583;7627:9186">
              <div className="box-border content-stretch flex gap-[var(--spacing-02,8px)] items-center p-[var(--spacing-00,0px)] relative shrink-0 w-full" data-name="Mon-Divider" data-node-id="I8720:20583;7627:9187">
                <div className="flex-[1_0_0] h-0 min-h-px min-w-px relative shrink-0" data-name="Dash Line" data-node-id="I8720:20583;7627:9187;7615:1536">
                  <div className="absolute bottom-0 left-0 right-0 top-[-1px]" style={{ "--stroke-0": "rgba(136, 136, 136, 1)" } as React.CSSProperties}>
                    <img alt="" className="block max-w-none size-full" src={img18} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Mon-Options" data-node-id="I8720:20583;7627:9188">
                <div className="box-border content-stretch flex gap-[var(--spacing-00,0px)] items-center p-[var(--spacing-02,8px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0" data-name="Link" data-node-id="I8720:20583;7627:9189">
                  <FileText className="relative shrink-0 size-[16px]" />
                </div>
                <div className="box-border content-stretch flex gap-[var(--spacing-00,0px)] items-center p-[var(--spacing-02,8px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0" data-name="Link" data-node-id="I8720:20583;7627:9190">
                  <Money className="relative shrink-0 size-[16px]" />
                </div>
                <div className="box-border content-stretch flex gap-[var(--spacing-00,0px)] items-center p-[var(--spacing-02,8px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0" data-name="Link" data-node-id="I8720:20583;7627:9191">
                  <Folders className="relative shrink-0 size-[16px]" />
                </div>
                <div className="box-border content-stretch flex gap-[var(--spacing-00,0px)] items-center p-[var(--spacing-02,8px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0" data-name="Link" data-node-id="I8720:20583;7627:9192">
                  <Export className="relative shrink-0 size-[16px]" />
                </div>
                <div className="box-border content-stretch flex gap-[var(--spacing-00,0px)] items-center p-[var(--spacing-02,8px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0" data-name="Link" data-node-id="I8720:20583;8214:3203">
                  <ChatText className="relative shrink-0 size-[16px]" />
                </div>
                <div className="box-border content-stretch flex gap-[var(--spacing-00,0px)] items-center p-[var(--spacing-02,8px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0" data-name="Link" data-node-id="I8720:20583;8214:3718">
                  <TreeStructure className="relative shrink-0 size-[16px]" />
                </div>
                <div className="box-border content-stretch flex gap-[var(--spacing-00,0px)] items-center p-[var(--spacing-02,8px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0" data-name="Link" data-node-id="I8720:20583;7627:9193">
                  <Question className="relative shrink-0 size-[16px]" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer className="bg-[var(--background\/atom-menu-color-footer,#040a17)] box-border content-stretch flex gap-[var(--spacing-00,0px)] h-[56px] items-center justify-center px-[var(--spacing-05,24px)] py-[var(--spacing-04,16px)] relative shrink-0 w-full" />
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative shrink-0" data-name="Content" data-node-id="8720:20584">
        <Heaader className="bg-white box-border content-stretch flex flex-col items-end justify-center px-[var(--spacing-07,64px)] py-[var(--spacing-03,16px)] relative shadow-[0px_2px_4px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" />
        <div className="box-border content-stretch flex flex-col gap-[32px] items-start overflow-x-clip overflow-y-auto pb-[var(--spacing-08,64px)] pt-[var(--spacing-06,32px)] px-[var(--spacing-08,64px)] relative shrink-0 w-full" data-name="Body" data-node-id="8720:20586">
          <div className="content-stretch flex gap-[var(--corner-radius-02,8px)] items-center relative shrink-0" data-name="Bread-Crumb" data-node-id="8720:20587">
            <ItemBreadCrumb className="content-stretch flex gap-[var(--corner-radius-02,8px)] items-center relative shrink-0" />
            <div className="content-stretch flex gap-[var(--corner-radius-02,8px)] items-center relative shrink-0" data-name="Item-BreadCrumb" data-node-id="I8720:20587;3111:2315">
              <div className="content-stretch flex gap-[10px] items-start relative shrink-0" data-name="Seta" data-node-id="I8720:20587;3111:2315;3111:2025">
                <CaretRight className="relative shrink-0 size-[16px]" />
              </div>
              <p className="font-['Poppins:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[16px] text-[color:var(--bread-crumb\/option\/default\/atom-breadcrumb-home-content-default,#888888)]" data-node-id="I8720:20587;3111:2315;3111:2027">
                Gestão de documentos
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--corner-radius-02,8px)] items-center relative shrink-0" data-name="Item-BreadCrumb" data-node-id="I8720:20587;3111:2323">
              <div className="content-stretch flex gap-[10px] items-start relative shrink-0" data-name="Seta" data-node-id="I8720:20587;3111:2323;3111:2029">
                <CaretRight className="relative shrink-0 size-[16px]" />
              </div>
              <p className="font-['Poppins:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[16px] text-[color:var(--bread-crumb\/option\/selected\/atom-breadcrumb-option-content-selected,#ff9137)]" data-node-id="I8720:20587;3111:2323;3111:2031">
                Novo documento
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative rounded-bl-[var(--spacing-04,16px)] rounded-br-[var(--spacing-04,16px)] rounded-tl-[var(--spacing-04,16px)] rounded-tr-[16px] shrink-0 w-full" data-name="Content" data-node-id="8720:20588">
            <div className="bg-white box-border content-stretch flex flex-col gap-[var(--spacing-06,32px)] items-center px-[32px] py-[var(--spacing-06,32px)] relative rounded-[var(--spacing-04,16px)] shrink-0 w-full" data-name="Bootstrap" data-node-id="8720:20590">
              <div className="box-border content-stretch flex gap-[var(--spacing-00,0px)] items-center p-[var(--spacing-00,0px)] relative shrink-0 w-full" data-name="Header" data-node-id="8720:20591">
                <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-h-px min-w-px relative shrink-0" data-name="Title" data-node-id="8720:20592">
                  <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Title" data-node-id="8720:20593">
                    <ButtonVoltar className="content-stretch flex flex-col items-center justify-center relative shrink-0" />
                    <p className="font-['Poppins:SemiBold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[20px] text-[color:var(--neutral\/n-dark-800,#454545)]" data-node-id="8720:20595">
                      ASO - Documento 456
                    </p>
                  </div>
                  <div className="bg-[var(--neutro\/light-0,#ffffff)] border border-[var(--neutral\/n-light-100,#e7e7e7)] border-solid box-border content-stretch flex gap-[var(--spacing-03,16px)] items-center justify-center opacity-0 px-[var(--espaçamento\/spacing_sm,16px)] py-[12px] relative rounded-[8px] shrink-0" data-name="Version-Drop" data-node-id="8720:20596">
                    <p className="font-['Poppins:Medium',sans-serif] leading-[16px] not-italic relative shrink-0 text-[16px] text-[color:var(--neutral\/n-grey-400,#888888)]" data-node-id="I8720:20596;4866:4972">
                      Versão 1.0
                    </p>
                    <div className="relative shrink-0 size-[16px]" data-name="CaretDown" data-node-id="I8720:20596;4866:4973">
                      <div className="absolute inset-[32.8%_14.05%_26.55%_14.05%]" data-name="Vector" data-node-id="I8720:20596;4866:4973;8899:79554">
                        <div className="absolute inset-0" style={{ "--fill-0": "rgba(136, 136, 136, 1)" } as React.CSSProperties}>
                          <img alt="" className="block max-w-none size-full" src={img19} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-0 relative shrink-0 w-full" data-name="Divider" data-node-id="8720:20597">
                <div className="absolute inset-[-0.5px_-0.04%]">
                  <img alt="" className="block max-w-none size-full" src={imgDivider} />
                </div>
              </div>
              <div className="border border-[var(--neutral\/n-light-50,#f6f6f6)] border-solid relative rounded-[var(--spacing-02,8px)] shrink-0 w-full" data-name="Content" data-node-id="8720:20599">
                <div className="content-stretch flex flex-col items-center overflow-clip relative rounded-[inherit] w-full">
                  <div className="bg-[var(--neutro\/light-50,#f6f6f6)] box-border content-stretch flex gap-[var(--spacing-02,8px)] items-center px-[32px] py-[var(--spacing-06,32px)] relative shrink-0 w-full" data-name="Steps" data-node-id="8720:20600">
                    <div className="absolute bg-gradient-to-r from-10% from-[#f6f6f6] h-[84px] left-0 to-[rgba(246,246,246,0)] top-0 w-[32px]" data-name="Blur" data-node-id="8720:20605" />
                    <div className="absolute bg-gradient-to-l from-10% from-[#f6f6f6] h-[84px] right-0 to-[rgba(246,246,246,0)] top-0 w-[32px]" data-name="Blur" data-node-id="8720:20606" />
                    <div className="box-border content-stretch flex flex-[1_0_0] gap-[var(--spacing-02,8px)] items-center justify-center min-h-px min-w-px p-[var(--spacing-00,0px)] relative shrink-0" data-name="Steps-Forms" data-node-id="8720:20601">
                      <div className="bg-[var(--steps\/check\/default\/atom-step-check-icon-background-default,#c1f1cb)] box-border content-stretch flex gap-[10px] items-center justify-center px-[6px] py-[var(--spacing-03,12px)] relative rounded-[var(--corner-radius-05,32px)] shrink-0 size-[32px]" data-name="Número" data-node-id="I8720:20601;5152:7228">
                        <Check format="Stroke" className="relative shrink-0 size-[16px]" />
                      </div>
                      <p className="font-['Poppins:SemiBold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[14px] text-[color:var(--steps\/check\/default\/atom-step-check-label-default,#0c0c0c)]" data-node-id="I8720:20601;5152:7231">
                        IDENTIFICAÇÃO
                      </p>
                      <div className="flex-[1_0_0] h-0 min-h-px min-w-px relative shrink-0" data-name="Line" data-node-id="I8720:20601;5152:7232">
                        <div className="absolute inset-[-1px_-0.3%]" style={{ "--stroke-0": "rgba(209, 209, 209, 1)" } as React.CSSProperties}>
                          <img alt="" className="block max-w-none size-full" src={img20} />
                        </div>
                      </div>
                    </div>
                    <div className="box-border content-stretch flex flex-[1_0_0] gap-[var(--spacing-02,8px)] items-center justify-center min-h-px min-w-px p-[var(--spacing-00,0px)] relative shrink-0" data-name="Steps-Forms" data-node-id="8720:20603">
                      <div className="bg-[var(--steps\/check\/default\/atom-step-check-icon-background-default,#c1f1cb)] box-border content-stretch flex gap-[10px] items-center justify-center px-[6px] py-[var(--spacing-03,12px)] relative rounded-[var(--corner-radius-05,32px)] shrink-0 size-[32px]" data-name="Número" data-node-id="I8720:20603;5152:7228">
                        <Check format="Stroke" className="relative shrink-0 size-[16px]" />
                      </div>
                      <p className="font-['Poppins:SemiBold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[14px] text-[color:var(--steps\/check\/default\/atom-step-check-label-default,#0c0c0c)]" data-node-id="I8720:20603;5152:7231">
                        ACEITAÇÃO
                      </p>
                      <div className="flex-[1_0_0] h-0 min-h-px min-w-px relative shrink-0" data-name="Line" data-node-id="I8720:20603;5152:7232">
                        <div className="absolute inset-[-1px_-0.28%]" style={{ "--stroke-0": "rgba(209, 209, 209, 1)" } as React.CSSProperties}>
                          <img alt="" className="block max-w-none size-full" src={img21} />
                        </div>
                      </div>
                    </div>
                    <div className="box-border content-stretch flex gap-[var(--spacing-02,8px)] items-center justify-center p-[var(--spacing-00,0px)] relative shrink-0" data-name="Steps-Forms" data-node-id="8720:20604">
                      <div className="border border-[var(--steps\/active\/default\/atom-step-active-icon-brackground-default,#ff9137)] border-solid box-border content-stretch flex gap-[10px] items-center p-[4px] relative rounded-[35px] shrink-0" data-name="Line" data-node-id="I8720:20604;5152:7222">
                        <div className="bg-[var(--steps\/active\/default\/atom-step-active-icon-brackground-default,#ff9137)] box-border content-stretch flex flex-col items-center justify-center relative rounded-[16px] shadow-[0px_0px_4px_0px_rgba(255,145,55,0.3)] shrink-0 size-[24px]" data-name="Número" data-node-id="I8720:20604;5152:7223">
                          <div className="flex flex-col font-['Poppins:SemiBold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[color:var(--steps\/active\/default\/atom-step-active-icon-default,#0c0c0c)] text-center w-[9px]" data-node-id="I8720:20604;5152:7224">
                            <p className="leading-[14px] whitespace-pre-wrap">3</p>
                          </div>
                        </div>
                      </div>
                      <p className="font-['Poppins:SemiBold',sans-serif] leading-[14px] not-italic relative shrink-0 text-[14px] text-[color:var(--steps\/active\/default\/atom-step-active-label-default,#ff9137)]" data-node-id="I8720:20604;5152:7225">
                        DEPÓSITO
                      </p>
                    </div>
                  </div>
                  <div className="box-border content-stretch flex flex-col gap-[var(--spacing-08,64px)] isolate items-start pb-[var(--spacing-00,0px)] pt-[var(--spacing-08,64px)] px-0 relative shrink-0 w-[1168px]" data-name="Analise-Regras" data-node-id="8720:20609">
                    <div className="content-stretch flex flex-col gap-[var(--spacing-06,32px)] isolate items-start relative shrink-0 w-full z-[4]" data-name="Section Periodicidade" data-node-id="8763:63487">
                      <div className="box-border content-stretch flex gap-[32px] h-[48px] items-center px-[32px] py-0 relative shrink-0 w-full z-[2]" data-name="Regras-Title" data-node-id="8720:20610">
                        <p className="font-['Poppins:SemiBold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[20px] text-[color:var(--neutro\/dark-900,#3d3d3d)]" data-node-id="8720:20611">
                          Periodicidade
                        </p>
                      </div>
                      <div className="box-border content-stretch flex flex-col gap-[10px] isolate items-start px-[var(--spacing-06,32px)] py-0 relative shrink-0 w-full z-[1]" data-name="Forms-Periodicidade" data-node-id="8757:50523">
                        <CadastroDePeriodicidade className="content-stretch flex flex-col gap-[var(--spacing-06,32px)] isolate items-start relative shrink-0 w-full z-[1]" />
                      </div>
                    </div>
                    <div className="h-0 relative shrink-0 w-[1168px] z-[3]" data-name="Divider" data-node-id="8759:50783">
                      <div className="absolute bottom-[-0.5px] left-0 right-0 top-[-0.5px]">
                        <img alt="" className="block max-w-none size-full" src={imgDivider1} />
                      </div>
                    </div>
                    <div className="box-border content-stretch flex flex-col gap-[var(--spacing-08,64px)] items-start px-[var(--spacing-06,32px)] py-[var(--spacing-00,0px)] relative shrink-0 w-[1168px] z-[2]" data-name="Identificação" data-node-id="8759:50785">
                      <div className="content-stretch flex flex-col gap-[var(--spacing-06,32px)] items-start relative shrink-0 w-full" data-name="Container-Diretriz" data-node-id="8759:50789">
                        <div className="content-stretch flex flex-col gap-[var(--spacing-06,32px)] items-start relative rounded-[var(--corner-radius-02,8px)] shrink-0 w-full" data-name="Table - Orientações" data-node-id="I8759:50789;8760:61471">
                          <div className="box-border content-stretch flex items-end justify-between p-[var(--spacing-00,0px)] relative shrink-0 w-full" data-name="Vincular" data-node-id="I8759:50789;8760:61472">
                            <div className="content-stretch flex gap-[var(--spacing-01,4px)] items-end relative shrink-0" data-name="Text" data-node-id="I8759:50789;8760:61473">
                              <p className="font-['Poppins:SemiBold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[20px] text-[color:var(--neutral\/n-dark-800,#454545)]" data-node-id="I8759:50789;8760:61474">
                                Documentos substitutos
                              </p>
                            </div>
                            <button className="border border-[var(--buttons\/secondary\/default\/atom-button-secondary-stroke-default,#0075ff)] border-solid box-border content-stretch cursor-pointer flex gap-[var(--espaçamento\/spacing_xs,8px)] items-center justify-center overflow-visible px-[var(--espaçamento\/spacing_sm,16px)] py-[var(--spacing-03,12px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0" data-name="Button" data-node-id="I8759:50789;8760:61477">
                              <PlusCircle className="relative shrink-0 size-[24px]" />
                              <p className="font-['Poppins:Medium',sans-serif] leading-[16px] not-italic relative shrink-0 text-[16px] text-[color:var(--buttons\/secondary\/default\/atom-button-secondary-content-default,#0075ff)]" data-node-id="I8759:50789;8760:61477;2673:1321">
                                Vincular documento
                              </p>
                            </button>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Table" data-node-id="I8759:50789;8760:61478">
                            <div className="border border-[var(--table\/line\/default\/atom-table-line-stroke-default,#e7e7e7)] border-solid relative rounded-[var(--corner-radius-02,8px)] shrink-0 w-full" data-name="Table" data-node-id="I8759:50789;8760:61479">
                              <div className="box-border content-stretch flex flex-col gap-[var(--spacing-00,0px)] items-start justify-end overflow-clip p-[var(--spacing-00,0px)] relative rounded-[inherit] w-full">
                                <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-name="Header" data-node-id="I8759:50789;8760:61480">
                                  <div className="bg-[var(--table\/title\/atom-table-background-title,#ffffff)] box-border content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px min-w-px not-italic p-[16px] relative self-stretch shrink-0 whitespace-pre-wrap" data-name="Header-Text" data-node-id="I8759:50789;8760:61481">
                                    <p className="font-['Poppins:SemiBold',sans-serif] leading-[16px] relative shrink-0 text-[16px] text-[color:var(--table\/title\/atom-table-title-text,#3d3d3d)] w-full" data-node-id="I8759:50789;8760:61482">
                                      Documentos substitutos
                                    </p>
                                    <p className="font-['Poppins:Regular',sans-serif] leading-[14px] relative shrink-0 text-[14px] text-[color:var(--table\/title\/atom-table-subtitle-text,#888888)] w-full" data-node-id="I8759:50789;8760:61483">
                                      Tipos de documentos utilizados para substituir o documento original
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="box-border content-stretch flex gap-[var(--spacing-00,0px)] h-[112px] items-center justify-end p-[var(--spacing-06,32px)] relative shrink-0 w-[1168px] z-[1]" data-name="Section-Btn-Action" data-node-id="8759:50770">
                      <div className="border border-[var(--buttons\/secondary\/default\/atom-button-secondary-stroke-default,#0075ff)] border-solid box-border content-stretch flex gap-[var(--espaçamento\/spacing_xs,8px)] h-full items-center justify-center px-[var(--espaçamento\/spacing_sm,16px)] py-[var(--spacing-03,12px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0" data-name="Button" data-node-id="8759:50771">
                        <p className="font-['Poppins:Medium',sans-serif] leading-[16px] not-italic relative shrink-0 text-[16px] text-[color:var(--buttons\/secondary\/default\/atom-button-secondary-content-default,#0075ff)]" data-node-id="I8759:50771;2673:1321">
                          Salvar
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[var(--neutro\/light-50,#f6f6f6)] box-border content-stretch flex gap-[16px] h-[80px] items-start justify-end px-[32px] py-[16px] relative rounded-bl-[var(--spacing-02,8px)] rounded-br-[var(--spacing-02,8px)] shrink-0 w-[1168px]" data-name="Buscar" data-node-id="8759:50773">
                    <div className="bg-[var(--buttons\/primary\/disable\/atom-button-primary-background-disable,#ffd7a8)] box-border content-stretch flex gap-[var(--espaçamento\/spacing_xs,8px)] h-[48px] items-center justify-center px-[var(--espaçamento\/spacing_sm,16px)] py-[var(--spacing-03,12px)] relative rounded-[var(--corner-radius-02,8px)] shrink-0" data-name="Button" data-node-id="8759:50774">
                      <p className="font-['Poppins:Medium',sans-serif] leading-[16px] not-italic relative shrink-0 text-[16px] text-[color:var(--buttons\/primary\/disable\/atom-button-primary-content-disable,#6d6d6d)]" data-node-id="I8759:50774;2658:1222">
                        Publicar
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="h-[100px] shrink-0 w-full" data-name="Suport" data-node-id="8720:20746" />
        </div>
      </div>
    </div>
  );
}


