// 定义组件属性
export interface Props {
  requestId?: string;
  dataId?: string;
  workflowId?: string;
  isCreate?: string;
  containerId?: string;
  bizData?: object; // 业务系统需要的数据
}

export enum FormFieldName {
  applicant = '测试申请人',
  reason = '测试申请事由',
  type = '测试申请类型'
}
