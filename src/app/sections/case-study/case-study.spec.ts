import { MockBuilder, MockRender, ngMocks } from 'ng-mocks';

import { SectionHeader } from '@shared/components/section-header/section-header';
import {
  CASE_STUDY_DESCRIPTION,
  CASE_STUDY_EYEBROW,
  CASE_STUDY_RESULT_LABEL,
  CASE_STUDY_RESULT_LEAD,
  CASE_STUDY_RESULT_QUOTE,
  CASE_STUDY_TITLE,
} from './data/case-study-copy';
import { CASE_STUDY_STEPS } from './data/case-study-steps';
import { CaseStudy } from './case-study';

describe('CaseStudy', () => {
  beforeEach(() => MockBuilder(CaseStudy).mock(SectionHeader));

  it('passes copy to the section header', () => {
    MockRender(CaseStudy);

    const sectionHeader = ngMocks.find(SectionHeader);

    expect(ngMocks.input(sectionHeader, 'eyebrow')).toBe(CASE_STUDY_EYEBROW);
    expect(ngMocks.input(sectionHeader, 'title')).toBe(CASE_STUDY_TITLE);
    expect(ngMocks.input(sectionHeader, 'description')).toBe(CASE_STUDY_DESCRIPTION);
  });

  it('renders each step in order with its numeral, title and body', () => {
    MockRender(CaseStudy);

    const steps = ngMocks.findAll('.case-study__step');

    expect(steps).toHaveLength(CASE_STUDY_STEPS.length);
    CASE_STUDY_STEPS.forEach((step, index) => {
      expect(ngMocks.formatText(ngMocks.find(steps[index], '.case-study__numeral'))).toBe(`0${String(index + 1)}`);
      expect(ngMocks.formatText(ngMocks.find(steps[index], '.case-study__step-title'))).toBe(step.title);
      expect(ngMocks.formatText(ngMocks.find(steps[index], '.case-study__step-body'))).toBe(step.body);
    });
  });

  it('closes with the result as a pull quote', () => {
    MockRender(CaseStudy);

    expect(ngMocks.formatText(ngMocks.find('.case-study__result-label'))).toBe(CASE_STUDY_RESULT_LABEL);
    expect(ngMocks.formatText(ngMocks.find('.case-study__quote'))).toBe(
      `${CASE_STUDY_RESULT_LEAD} ${CASE_STUDY_RESULT_QUOTE}`,
    );
  });
});
