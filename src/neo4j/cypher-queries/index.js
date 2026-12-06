import { getShowQueries as getAwardShowQueries } from './award/index.js';
import {
	getCreateQuery as getAwardCeremonyCreateQuery,
	getEditQuery as getAwardCeremonyEditQuery,
	getUpdateQuery as getAwardCeremonyUpdateQuery,
	getShowQueries as getAwardCeremonyShowQueries,
	getListQuery as getAwardCeremonyListQuery
} from './award-ceremony/index.js';
import { getShowQueries as getCharacterShowQueries } from './character/index.js';
import { getShowQueries as getCompanyShowQueries } from './company/index.js';
import {
	getCreateQuery as getFestivalCreateQuery,
	getEditQuery as getFestivalEditQuery,
	getUpdateQuery as getFestivalUpdateQuery,
	getShowQueries as getFestivalShowQueries,
	getListQuery as getFestivalListQuery
} from './festival/index.js';
import { getShowQueries as getFestivalSeriesShowQueries } from './festival-series/index.js';
import {
	getCreateQuery as getLocaleCreateQuery,
	getEditQuery as getLocaleEditQuery,
	getUpdateQuery as getLocaleUpdateQuery,
	getShowQueries as getLocaleShowQueries
} from './locale/index.js';
import {
	getCreateQuery as getMaterialCreateQuery,
	getEditQuery as getMaterialEditQuery,
	getUpdateQuery as getMaterialUpdateQuery,
	getShowQueries as getMaterialShowQueries,
	getListQuery as getMaterialListQuery
} from './material/index.js';
import { getShowQueries as getPersonShowQueries } from './person/index.js';
import {
	getCreateQuery as getPlaceCreateQuery,
	getEditQuery as getPlaceEditQuery,
	getUpdateQuery as getPlaceUpdateQuery,
	getShowQueries as getPlaceShowQueries
} from './place/index.js';
import {
	getCreateQuery as getProductionCreateQuery,
	getEditQuery as getProductionEditQuery,
	getUpdateQuery as getProductionUpdateQuery,
	getShowQueries as getProductionShowQueries,
	getListQuery as getProductionListQuery
} from './production/index.js';
import { getSearchQuery } from './search/index.js';
import { getShowQueries as getSeasonShowQueries } from './season/index.js';
import {
	getCreateQuery as getSharedCreateQuery,
	getEditQuery as getSharedEditQuery,
	getUpdateQuery as getSharedUpdateQuery,
	getDeleteQuery as getSharedDeleteQuery,
	getListQuery as getSharedListQuery
} from './shared/index.js';
import {
	getCreateQuery as getTimeCreateQuery,
	getEditQuery as getTimeEditQuery,
	getUpdateQuery as getTimeUpdateQuery,
	getShowQueries as getTimeShowQueries,
	getListQuery as getTimeListQuery
} from './time/index.js';
import {
	getAwardContextualDuplicateRecordCheckQuery,
	getDuplicateRecordCheckQuery,
	getExistenceCheckQuery,
	getOriginalVersionMaterialChecksQuery,
	getSourceMaterialChecksQuery,
	getSubMaterialChecksQuery,
	getSubProductionChecksQuery,
	getSubVenueChecksQuery,
	getSurLocaleChecksQuery,
	getSurPlaceChecksQuery
} from './validation/index.js';
import {
	getCreateQuery as getVenueCreateQuery,
	getEditQuery as getVenueEditQuery,
	getUpdateQuery as getVenueUpdateQuery,
	getShowQueries as getVenueShowQueries,
	getListQuery as getVenueListQuery
} from './venue/index.js';
import { MODELS } from '../../utils/constants.js';

const getCreateQueries = {
	[MODELS.AWARD_CEREMONY]: getAwardCeremonyCreateQuery,
	[MODELS.FESTIVAL]: getFestivalCreateQuery,
	[MODELS.LOCALE]: getLocaleCreateQuery,
	[MODELS.MATERIAL]: getMaterialCreateQuery,
	[MODELS.PLACE]: getPlaceCreateQuery,
	[MODELS.PRODUCTION]: getProductionCreateQuery,
	[MODELS.TIME]: getTimeCreateQuery,
	[MODELS.VENUE]: getVenueCreateQuery
};

const getEditQueries = {
	[MODELS.AWARD_CEREMONY]: getAwardCeremonyEditQuery,
	[MODELS.FESTIVAL]: getFestivalEditQuery,
	[MODELS.LOCALE]: getLocaleEditQuery,
	[MODELS.MATERIAL]: getMaterialEditQuery,
	[MODELS.PLACE]: getPlaceEditQuery,
	[MODELS.PRODUCTION]: getProductionEditQuery,
	[MODELS.TIME]: getTimeEditQuery,
	[MODELS.VENUE]: getVenueEditQuery
};

const getUpdateQueries = {
	[MODELS.AWARD_CEREMONY]: getAwardCeremonyUpdateQuery,
	[MODELS.FESTIVAL]: getFestivalUpdateQuery,
	[MODELS.LOCALE]: getLocaleUpdateQuery,
	[MODELS.MATERIAL]: getMaterialUpdateQuery,
	[MODELS.PLACE]: getPlaceUpdateQuery,
	[MODELS.PRODUCTION]: getProductionUpdateQuery,
	[MODELS.TIME]: getTimeUpdateQuery,
	[MODELS.VENUE]: getVenueUpdateQuery
};

const getShowQueries = {
	[MODELS.AWARD]: getAwardShowQueries,
	[MODELS.AWARD_CEREMONY]: getAwardCeremonyShowQueries,
	[MODELS.CHARACTER]: getCharacterShowQueries,
	[MODELS.COMPANY]: getCompanyShowQueries,
	[MODELS.FESTIVAL]: getFestivalShowQueries,
	[MODELS.FESTIVAL_SERIES]: getFestivalSeriesShowQueries,
	[MODELS.LOCALE]: getLocaleShowQueries,
	[MODELS.MATERIAL]: getMaterialShowQueries,
	[MODELS.PERSON]: getPersonShowQueries,
	[MODELS.PLACE]: getPlaceShowQueries,
	[MODELS.PRODUCTION]: getProductionShowQueries,
	[MODELS.SEASON]: getSeasonShowQueries,
	[MODELS.TIME]: getTimeShowQueries,
	[MODELS.VENUE]: getVenueShowQueries
};

const getListQueries = {
	[MODELS.AWARD_CEREMONY]: getAwardCeremonyListQuery,
	[MODELS.FESTIVAL]: getFestivalListQuery,
	[MODELS.MATERIAL]: getMaterialListQuery,
	[MODELS.PRODUCTION]: getProductionListQuery,
	[MODELS.TIME]: getTimeListQuery,
	[MODELS.VENUE]: getVenueListQuery
};

const sharedQueries = {
	getCreateQuery: getSharedCreateQuery,
	getEditQuery: getSharedEditQuery,
	getUpdateQuery: getSharedUpdateQuery,
	getDeleteQuery: getSharedDeleteQuery,
	getListQuery: getSharedListQuery
};

const validationQueries = {
	getAwardContextualDuplicateRecordCheckQuery,
	getDuplicateRecordCheckQuery,
	getExistenceCheckQuery,
	getOriginalVersionMaterialChecksQuery,
	getSourceMaterialChecksQuery,
	getSubMaterialChecksQuery,
	getSubProductionChecksQuery,
	getSubVenueChecksQuery,
	getSurLocaleChecksQuery,
	getSurPlaceChecksQuery
};

const searchQueries = {
	getSearchQuery
};

export {
	getCreateQueries,
	getEditQueries,
	getUpdateQueries,
	getShowQueries,
	getListQueries,
	searchQueries,
	sharedQueries,
	validationQueries
};
