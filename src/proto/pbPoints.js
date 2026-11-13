/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-mixed-operators, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars, default-case, jsdoc/require-param*/
"use strict";

var $protobuf = require("protobufjs/minimal");

// Common aliases
var $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;
var $Object = $util.global.Object, $undefined = $util.global.undefined, $Error = $util.global.Error, $RangeError = $util.global.RangeError, $TypeError = $util.global.TypeError, $String = $util.global.String, $Number = $util.global.Number, $Array = $util.global.Array, $parseInt = $util.global.parseInt, $BigInt = $util.global.BigInt;

// Exported root namespace
var $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

$root.pbcommon = (function() {

    /**
     * Namespace pbcommon.
     * @exports pbcommon
     * @namespace
     */
    var pbcommon = {};

    /**
     * EnumCode enum.
     * @name pbcommon.EnumCode
     * @enum {number}
     * @property {number} None=0 None value
     * @property {number} Success=200 Success value
     * @property {number} Forbidden=403 Forbidden value
     * @property {number} Fail=500 Fail value
     * @property {number} Unknown=501 Unknown value
     * @property {number} Internal=502 Internal value
     * @property {number} Invalid=503 Invalid value
     * @property {number} InvalidParam=504 InvalidParam value
     * @property {number} ParamError=505 ParamError value
     * @property {number} TooManyRequests=511 TooManyRequests value
     * @property {number} FindError=1001 FindError value
     * @property {number} CreateError=1002 CreateError value
     * @property {number} DeleteError=1003 DeleteError value
     * @property {number} UpdateError=1004 UpdateError value
     * @property {number} InvalidToken=2002 InvalidToken value
     * @property {number} InvalidSign=2003 InvalidSign value
     * @property {number} NotLogin=2004 NotLogin value
     * @property {number} LoginTimeout=2005 LoginTimeout value
     * @property {number} LoginError=2006 LoginError value
     * @property {number} LoginForbidden=2007 LoginForbidden value
     * @property {number} LoginExpired=2008 LoginExpired value
     * @property {number} LoginInvalid=2009 LoginInvalid value
     * @property {number} LoginInvalidPassword=2010 LoginInvalidPassword value
     * @property {number} LoginInvalidUsername=2011 LoginInvalidUsername value
     * @property {number} LoginInvalidEmail=2012 LoginInvalidEmail value
     * @property {number} LoginInvalidPhone=2013 LoginInvalidPhone value
     * @property {number} LoginInvalidUsernameOrEmail=2014 LoginInvalidUsernameOrEmail value
     * @property {number} LoginSocketRepeat=2015 LoginSocketRepeat value
     * @property {number} RoleIsNotExist=3001 RoleIsNotExist value
     * @property {number} UserIsExist=3002 UserIsExist value
     * @property {number} UserIsBan=3003 UserIsBan value
     * @property {number} TalkIsBan=5001 TalkIsBan value
     * @property {number} EnterRoomErr=5002 EnterRoomErr value
     * @property {number} HalaChatNeedBuy=10001 HalaChatNeedBuy value
     * @property {number} HalaPriceOutRange=10002 HalaPriceOutRange value
     * @property {number} GamePhaseNotMatch=20001 GamePhaseNotMatch value
     * @property {number} GameNotStarted=20002 GameNotStarted value
     * @property {number} InsufficientBalance=20003 InsufficientBalance value
     */
    pbcommon.EnumCode = (function() {
        var valuesById = $Object.create(null), values = $Object.create(valuesById);
        values[valuesById[0] = "None"] = 0;
        values[valuesById[200] = "Success"] = 200;
        values[valuesById[403] = "Forbidden"] = 403;
        values[valuesById[500] = "Fail"] = 500;
        values[valuesById[501] = "Unknown"] = 501;
        values[valuesById[502] = "Internal"] = 502;
        values[valuesById[503] = "Invalid"] = 503;
        values[valuesById[504] = "InvalidParam"] = 504;
        values[valuesById[505] = "ParamError"] = 505;
        values[valuesById[511] = "TooManyRequests"] = 511;
        values[valuesById[1001] = "FindError"] = 1001;
        values[valuesById[1002] = "CreateError"] = 1002;
        values[valuesById[1003] = "DeleteError"] = 1003;
        values[valuesById[1004] = "UpdateError"] = 1004;
        values[valuesById[2002] = "InvalidToken"] = 2002;
        values[valuesById[2003] = "InvalidSign"] = 2003;
        values[valuesById[2004] = "NotLogin"] = 2004;
        values[valuesById[2005] = "LoginTimeout"] = 2005;
        values[valuesById[2006] = "LoginError"] = 2006;
        values[valuesById[2007] = "LoginForbidden"] = 2007;
        values[valuesById[2008] = "LoginExpired"] = 2008;
        values[valuesById[2009] = "LoginInvalid"] = 2009;
        values[valuesById[2010] = "LoginInvalidPassword"] = 2010;
        values[valuesById[2011] = "LoginInvalidUsername"] = 2011;
        values[valuesById[2012] = "LoginInvalidEmail"] = 2012;
        values[valuesById[2013] = "LoginInvalidPhone"] = 2013;
        values[valuesById[2014] = "LoginInvalidUsernameOrEmail"] = 2014;
        values[valuesById[2015] = "LoginSocketRepeat"] = 2015;
        values[valuesById[3001] = "RoleIsNotExist"] = 3001;
        values[valuesById[3002] = "UserIsExist"] = 3002;
        values[valuesById[3003] = "UserIsBan"] = 3003;
        values[valuesById[5001] = "TalkIsBan"] = 5001;
        values[valuesById[5002] = "EnterRoomErr"] = 5002;
        values[valuesById[10001] = "HalaChatNeedBuy"] = 10001;
        values[valuesById[10002] = "HalaPriceOutRange"] = 10002;
        values[valuesById[20001] = "GamePhaseNotMatch"] = 20001;
        values[valuesById[20002] = "GameNotStarted"] = 20002;
        values[valuesById[20003] = "InsufficientBalance"] = 20003;
        return values;
    })();

    pbcommon.CommonResult = (function() {

        /**
         * Properties of a CommonResult.
         * @typedef {Object} pbcommon.CommonResult.$Properties
         * @property {pbcommon.EnumCode|null} [code] CommonResult code
         * @property {string|null} [msg] CommonResult msg
         * @property {number|null} [subCode] CommonResult subCode
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a CommonResult.
         * @memberof pbcommon
         * @interface ICommonResult
         * @augments pbcommon.CommonResult.$Properties
         * @deprecated Use pbcommon.CommonResult.$Properties instead.
         */

        /**
         * Shape of a CommonResult.
         * @typedef {pbcommon.CommonResult.$Properties} pbcommon.CommonResult.$Shape
         */

        /**
         * Constructs a new CommonResult.
         * @memberof pbcommon
         * @classdesc Represents a CommonResult.
         * @constructor
         * @param {pbcommon.CommonResult.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        var CommonResult = function (properties) {
            if (properties)
                for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * CommonResult code.
         * @member {pbcommon.EnumCode} code
         * @memberof pbcommon.CommonResult
         * @instance
         */
        CommonResult.prototype.code = 0;

        /**
         * CommonResult msg.
         * @member {string} msg
         * @memberof pbcommon.CommonResult
         * @instance
         */
        CommonResult.prototype.msg = "";

        /**
         * CommonResult subCode.
         * @member {number} subCode
         * @memberof pbcommon.CommonResult
         * @instance
         */
        CommonResult.prototype.subCode = 0;

        /**
         * Creates a new CommonResult instance using the specified properties.
         * @function create
         * @memberof pbcommon.CommonResult
         * @static
         * @param {pbcommon.CommonResult.$Properties=} [properties] Properties to set
         * @returns {pbcommon.CommonResult} CommonResult instance
         * @type {{
         *   (properties: pbcommon.CommonResult.$Shape): pbcommon.CommonResult & pbcommon.CommonResult.$Shape;
         *   (properties?: pbcommon.CommonResult.$Properties): pbcommon.CommonResult;
         * }}
         */
        CommonResult.create = function(properties) {
            return new CommonResult(properties);
        };

        /**
         * Encodes the specified CommonResult message. Does not implicitly {@link pbcommon.CommonResult.verify|verify} messages.
         * @function encode
         * @memberof pbcommon.CommonResult
         * @static
         * @param {pbcommon.CommonResult.$Properties} message CommonResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CommonResult.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.code != null && $Object.hasOwnProperty.call(message, "code") && message.code !== 0)
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.msg != null && $Object.hasOwnProperty.call(message, "msg") && message.msg !== "")
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.subCode != null && $Object.hasOwnProperty.call(message, "subCode") && message.subCode !== 0)
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.subCode);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (var i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified CommonResult message, length delimited. Does not implicitly {@link pbcommon.CommonResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbcommon.CommonResult
         * @static
         * @param {pbcommon.CommonResult.$Properties} message CommonResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CommonResult.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a CommonResult message from the specified reader or buffer.
         * @function decode
         * @memberof pbcommon.CommonResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbcommon.CommonResult & pbcommon.CommonResult.$Shape} CommonResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CommonResult.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.pbcommon.CommonResult();
            while (reader.pos < end) {
                var start = reader.pos;
                var tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                var wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.code = value;
                        else
                            delete message.code;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.msg = value;
                        else
                            delete message.msg;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.subCode = value;
                        else
                            delete message.subCode;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a CommonResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbcommon.CommonResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbcommon.CommonResult & pbcommon.CommonResult.$Shape} CommonResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CommonResult.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.size());
        };

        /**
         * Verifies a CommonResult message.
         * @function verify
         * @memberof pbcommon.CommonResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CommonResult.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.code != null && $Object.hasOwnProperty.call(message, "code"))
                if (typeof message.code !== "number" || (message.code | 0) !== message.code)
                    return "code: enum value expected";
            if (message.msg != null && $Object.hasOwnProperty.call(message, "msg"))
                if (!$util.isString(message.msg))
                    return "msg: string expected";
            if (message.subCode != null && $Object.hasOwnProperty.call(message, "subCode"))
                if (!$util.isInteger(message.subCode))
                    return "subCode: integer expected";
            return null;
        };

        /**
         * Creates a CommonResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbcommon.CommonResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbcommon.CommonResult} CommonResult
         */
        CommonResult.fromObject = function (object, _depth) {
            if (object instanceof $root.pbcommon.CommonResult)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".pbcommon.CommonResult: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var message = new $root.pbcommon.CommonResult();
            if (object.code !== 0 && (typeof object.code !== "string" || $root.pbcommon.EnumCode[object.code] !== 0))
                switch (object.code) {
                case "None":
                case 0:
                    message.code = 0;
                    break;
                case "Success":
                case 200:
                    message.code = 200;
                    break;
                case "Forbidden":
                case 403:
                    message.code = 403;
                    break;
                case "Fail":
                case 500:
                    message.code = 500;
                    break;
                case "Unknown":
                case 501:
                    message.code = 501;
                    break;
                case "Internal":
                case 502:
                    message.code = 502;
                    break;
                case "Invalid":
                case 503:
                    message.code = 503;
                    break;
                case "InvalidParam":
                case 504:
                    message.code = 504;
                    break;
                case "ParamError":
                case 505:
                    message.code = 505;
                    break;
                case "TooManyRequests":
                case 511:
                    message.code = 511;
                    break;
                case "FindError":
                case 1001:
                    message.code = 1001;
                    break;
                case "CreateError":
                case 1002:
                    message.code = 1002;
                    break;
                case "DeleteError":
                case 1003:
                    message.code = 1003;
                    break;
                case "UpdateError":
                case 1004:
                    message.code = 1004;
                    break;
                case "InvalidToken":
                case 2002:
                    message.code = 2002;
                    break;
                case "InvalidSign":
                case 2003:
                    message.code = 2003;
                    break;
                case "NotLogin":
                case 2004:
                    message.code = 2004;
                    break;
                case "LoginTimeout":
                case 2005:
                    message.code = 2005;
                    break;
                case "LoginError":
                case 2006:
                    message.code = 2006;
                    break;
                case "LoginForbidden":
                case 2007:
                    message.code = 2007;
                    break;
                case "LoginExpired":
                case 2008:
                    message.code = 2008;
                    break;
                case "LoginInvalid":
                case 2009:
                    message.code = 2009;
                    break;
                case "LoginInvalidPassword":
                case 2010:
                    message.code = 2010;
                    break;
                case "LoginInvalidUsername":
                case 2011:
                    message.code = 2011;
                    break;
                case "LoginInvalidEmail":
                case 2012:
                    message.code = 2012;
                    break;
                case "LoginInvalidPhone":
                case 2013:
                    message.code = 2013;
                    break;
                case "LoginInvalidUsernameOrEmail":
                case 2014:
                    message.code = 2014;
                    break;
                case "LoginSocketRepeat":
                case 2015:
                    message.code = 2015;
                    break;
                case "RoleIsNotExist":
                case 3001:
                    message.code = 3001;
                    break;
                case "UserIsExist":
                case 3002:
                    message.code = 3002;
                    break;
                case "UserIsBan":
                case 3003:
                    message.code = 3003;
                    break;
                case "TalkIsBan":
                case 5001:
                    message.code = 5001;
                    break;
                case "EnterRoomErr":
                case 5002:
                    message.code = 5002;
                    break;
                case "HalaChatNeedBuy":
                case 10001:
                    message.code = 10001;
                    break;
                case "HalaPriceOutRange":
                case 10002:
                    message.code = 10002;
                    break;
                case "GamePhaseNotMatch":
                case 20001:
                    message.code = 20001;
                    break;
                case "GameNotStarted":
                case 20002:
                    message.code = 20002;
                    break;
                case "InsufficientBalance":
                case 20003:
                    message.code = 20003;
                    break;
                default:
                    if (typeof object.code === "number" && (object.code | 0) === object.code)
                        message.code = object.code;
                }
            if (object.msg != null)
                if (typeof object.msg !== "string" || object.msg.length)
                    message.msg = $String(object.msg);
            if (object.subCode != null)
                if ($Number(object.subCode) !== 0)
                    message.subCode = object.subCode | 0;
            return message;
        };

        /**
         * Creates a plain object from a CommonResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbcommon.CommonResult
         * @static
         * @param {pbcommon.CommonResult} message CommonResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CommonResult.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var object = {};
            if (options.defaults) {
                object.code = options.enums === $String ? "None" : 0;
                object.msg = "";
                object.subCode = 0;
            }
            if (message.code != null && $Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === $String ? $root.pbcommon.EnumCode[message.code] === $undefined ? message.code : $root.pbcommon.EnumCode[message.code] : message.code;
            if (message.msg != null && $Object.hasOwnProperty.call(message, "msg"))
                object.msg = message.msg;
            if (message.subCode != null && $Object.hasOwnProperty.call(message, "subCode"))
                object.subCode = message.subCode;
            return object;
        };

        /**
         * Converts this CommonResult to JSON.
         * @function toJSON
         * @memberof pbcommon.CommonResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CommonResult.prototype.toJSON = function() {
            return CommonResult.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for CommonResult
         * @function getTypeUrl
         * @memberof pbcommon.CommonResult
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        CommonResult.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/pbcommon.CommonResult";
        };

        return CommonResult;
    })();

    pbcommon.IdArgs = (function() {

        /**
         * Properties of an IdArgs.
         * @typedef {Object} pbcommon.IdArgs.$Properties
         * @property {number|Long|null} [id] IdArgs id
         * @property {string|null} [idStr] IdArgs idStr
         * @property {Array.<number|Long>|null} [ids] IdArgs ids
         * @property {Array.<string>|null} [idStrs] IdArgs idStrs
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of an IdArgs.
         * @memberof pbcommon
         * @interface IIdArgs
         * @augments pbcommon.IdArgs.$Properties
         * @deprecated Use pbcommon.IdArgs.$Properties instead.
         */

        /**
         * Shape of an IdArgs.
         * @typedef {pbcommon.IdArgs.$Properties} pbcommon.IdArgs.$Shape
         */

        /**
         * Constructs a new IdArgs.
         * @memberof pbcommon
         * @classdesc Represents an IdArgs.
         * @constructor
         * @param {pbcommon.IdArgs.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        var IdArgs = function (properties) {
            this.ids = [];
            this.idStrs = [];
            if (properties)
                for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * IdArgs id.
         * @member {number|Long} id
         * @memberof pbcommon.IdArgs
         * @instance
         */
        IdArgs.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * IdArgs idStr.
         * @member {string} idStr
         * @memberof pbcommon.IdArgs
         * @instance
         */
        IdArgs.prototype.idStr = "";

        /**
         * IdArgs ids.
         * @member {Array.<number|Long>} ids
         * @memberof pbcommon.IdArgs
         * @instance
         */
        IdArgs.prototype.ids = $util.emptyArray;

        /**
         * IdArgs idStrs.
         * @member {Array.<string>} idStrs
         * @memberof pbcommon.IdArgs
         * @instance
         */
        IdArgs.prototype.idStrs = $util.emptyArray;

        /**
         * Creates a new IdArgs instance using the specified properties.
         * @function create
         * @memberof pbcommon.IdArgs
         * @static
         * @param {pbcommon.IdArgs.$Properties=} [properties] Properties to set
         * @returns {pbcommon.IdArgs} IdArgs instance
         * @type {{
         *   (properties: pbcommon.IdArgs.$Shape): pbcommon.IdArgs & pbcommon.IdArgs.$Shape;
         *   (properties?: pbcommon.IdArgs.$Properties): pbcommon.IdArgs;
         * }}
         */
        IdArgs.create = function(properties) {
            return new IdArgs(properties);
        };

        /**
         * Encodes the specified IdArgs message. Does not implicitly {@link pbcommon.IdArgs.verify|verify} messages.
         * @function encode
         * @memberof pbcommon.IdArgs
         * @static
         * @param {pbcommon.IdArgs.$Properties} message IdArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        IdArgs.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.id != null && $Object.hasOwnProperty.call(message, "id") && (typeof message.id === "object" ? message.id.low || message.id.high : message.id !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.idStr != null && $Object.hasOwnProperty.call(message, "idStr") && message.idStr !== "")
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.idStr);
            if (message.ids != null && message.ids.length)
                writer.uint32(/* id 3, wireType 2 =*/26).int64s(message.ids);
            if (message.idStrs != null && message.idStrs.length)
                for (var i = 0; i < message.idStrs.length; ++i)
                    writer.uint32(/* id 4, wireType 2 =*/34).string(message.idStrs[i]);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (var i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified IdArgs message, length delimited. Does not implicitly {@link pbcommon.IdArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbcommon.IdArgs
         * @static
         * @param {pbcommon.IdArgs.$Properties} message IdArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        IdArgs.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes an IdArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbcommon.IdArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbcommon.IdArgs & pbcommon.IdArgs.$Shape} IdArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        IdArgs.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.pbcommon.IdArgs();
            while (reader.pos < end) {
                var start = reader.pos;
                var tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                var wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.id = value;
                        else
                            delete message.id;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.idStr = value;
                        else
                            delete message.idStr;
                        continue;
                    }
                case 3: {
                        if (wireType === 2) {
                            if (!(message.ids && message.ids.length))
                                message.ids = [];
                            reader.int64s(message.ids);
                            continue;
                        }
                        if (wireType !== 0)
                            break;
                        if (!(message.ids && message.ids.length))
                            message.ids = [];
                        message.ids.push(reader.int64());
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        if (!(message.idStrs && message.idStrs.length))
                            message.idStrs = [];
                        message.idStrs.push(reader.stringVerify());
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes an IdArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbcommon.IdArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbcommon.IdArgs & pbcommon.IdArgs.$Shape} IdArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        IdArgs.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.size());
        };

        /**
         * Verifies an IdArgs message.
         * @function verify
         * @memberof pbcommon.IdArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        IdArgs.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.idStr != null && $Object.hasOwnProperty.call(message, "idStr"))
                if (!$util.isString(message.idStr))
                    return "idStr: string expected";
            if (message.ids != null && $Object.hasOwnProperty.call(message, "ids")) {
                if (!$Array.isArray(message.ids))
                    return "ids: array expected";
                for (var i = 0; i < message.ids.length; ++i)
                    if (!$util.isInteger(message.ids[i]) && !(message.ids[i] && $util.isInteger(message.ids[i].low) && $util.isInteger(message.ids[i].high)))
                        return "ids: integer|Long[] expected";
            }
            if (message.idStrs != null && $Object.hasOwnProperty.call(message, "idStrs")) {
                if (!$Array.isArray(message.idStrs))
                    return "idStrs: array expected";
                for (var i = 0; i < message.idStrs.length; ++i)
                    if (!$util.isString(message.idStrs[i]))
                        return "idStrs: string[] expected";
            }
            return null;
        };

        /**
         * Creates an IdArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbcommon.IdArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbcommon.IdArgs} IdArgs
         */
        IdArgs.fromObject = function (object, _depth) {
            if (object instanceof $root.pbcommon.IdArgs)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".pbcommon.IdArgs: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var message = new $root.pbcommon.IdArgs();
            if (object.id != null)
                if (typeof object.id === "object" ? object.id.low || object.id.high : $Number(object.id) !== 0)
                    if ($util.Long)
                        message.id = $util.Long.fromValue(object.id, false);
                    else if (typeof object.id === "string")
                        message.id = $parseInt(object.id, 10);
                    else if (typeof object.id === "number")
                        message.id = object.id;
                    else if (typeof object.id === "object")
                        message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber();
            if (object.idStr != null)
                if (typeof object.idStr !== "string" || object.idStr.length)
                    message.idStr = $String(object.idStr);
            if (object.ids) {
                if (!$Array.isArray(object.ids))
                    throw $TypeError(".pbcommon.IdArgs.ids: array expected");
                message.ids = $Array(object.ids.length);
                for (var i = 0; i < object.ids.length; ++i)
                    if ($util.Long)
                        message.ids[i] = $util.Long.fromValue(object.ids[i], false);
                    else if (typeof object.ids[i] === "string")
                        message.ids[i] = $parseInt(object.ids[i], 10);
                    else if (typeof object.ids[i] === "number")
                        message.ids[i] = object.ids[i];
                    else if (typeof object.ids[i] === "object")
                        message.ids[i] = new $util.LongBits(object.ids[i].low >>> 0, object.ids[i].high >>> 0).toNumber();
            }
            if (object.idStrs) {
                if (!$Array.isArray(object.idStrs))
                    throw $TypeError(".pbcommon.IdArgs.idStrs: array expected");
                message.idStrs = $Array(object.idStrs.length);
                for (var i = 0; i < object.idStrs.length; ++i)
                    message.idStrs[i] = $String(object.idStrs[i]);
            }
            return message;
        };

        /**
         * Creates a plain object from an IdArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbcommon.IdArgs
         * @static
         * @param {pbcommon.IdArgs} message IdArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        IdArgs.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var object = {};
            if (options.arrays || options.defaults) {
                object.ids = [];
                object.idStrs = [];
            }
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.id = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.id = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.idStr = "";
            }
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.id = typeof message.id === "number" ? $BigInt(message.id) : $util.Long.fromBits(message.id.low >>> 0, message.id.high >>> 0, false).toBigInt();
                else if (typeof message.id === "number")
                    object.id = options.longs === $String ? $String(message.id) : message.id;
                else
                    object.id = options.longs === $String ? $util.Long.prototype.toString.call(message.id) : options.longs === $Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber() : message.id;
            if (message.idStr != null && $Object.hasOwnProperty.call(message, "idStr"))
                object.idStr = message.idStr;
            if (message.ids && message.ids.length) {
                object.ids = $Array(message.ids.length);
                for (var j = 0; j < message.ids.length; ++j)
                    if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                        object.ids[j] = typeof message.ids[j] === "number" ? $BigInt(message.ids[j]) : $util.Long.fromBits(message.ids[j].low >>> 0, message.ids[j].high >>> 0, false).toBigInt();
                    else if (typeof message.ids[j] === "number")
                        object.ids[j] = options.longs === $String ? $String(message.ids[j]) : message.ids[j];
                    else
                        object.ids[j] = options.longs === $String ? $util.Long.prototype.toString.call(message.ids[j]) : options.longs === $Number ? new $util.LongBits(message.ids[j].low >>> 0, message.ids[j].high >>> 0).toNumber() : message.ids[j];
            }
            if (message.idStrs && message.idStrs.length) {
                object.idStrs = $Array(message.idStrs.length);
                for (var j = 0; j < message.idStrs.length; ++j)
                    object.idStrs[j] = message.idStrs[j];
            }
            return object;
        };

        /**
         * Converts this IdArgs to JSON.
         * @function toJSON
         * @memberof pbcommon.IdArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        IdArgs.prototype.toJSON = function() {
            return IdArgs.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for IdArgs
         * @function getTypeUrl
         * @memberof pbcommon.IdArgs
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        IdArgs.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/pbcommon.IdArgs";
        };

        return IdArgs;
    })();

    pbcommon.PageInfo = (function() {

        /**
         * Properties of a PageInfo.
         * @typedef {Object} pbcommon.PageInfo.$Properties
         * @property {number|null} [page] PageInfo page
         * @property {number|null} [pageSize] PageInfo pageSize
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a PageInfo.
         * @memberof pbcommon
         * @interface IPageInfo
         * @augments pbcommon.PageInfo.$Properties
         * @deprecated Use pbcommon.PageInfo.$Properties instead.
         */

        /**
         * Shape of a PageInfo.
         * @typedef {pbcommon.PageInfo.$Properties} pbcommon.PageInfo.$Shape
         */

        /**
         * Constructs a new PageInfo.
         * @memberof pbcommon
         * @classdesc Represents a PageInfo.
         * @constructor
         * @param {pbcommon.PageInfo.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        var PageInfo = function (properties) {
            if (properties)
                for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * PageInfo page.
         * @member {number} page
         * @memberof pbcommon.PageInfo
         * @instance
         */
        PageInfo.prototype.page = 0;

        /**
         * PageInfo pageSize.
         * @member {number} pageSize
         * @memberof pbcommon.PageInfo
         * @instance
         */
        PageInfo.prototype.pageSize = 0;

        /**
         * Creates a new PageInfo instance using the specified properties.
         * @function create
         * @memberof pbcommon.PageInfo
         * @static
         * @param {pbcommon.PageInfo.$Properties=} [properties] Properties to set
         * @returns {pbcommon.PageInfo} PageInfo instance
         * @type {{
         *   (properties: pbcommon.PageInfo.$Shape): pbcommon.PageInfo & pbcommon.PageInfo.$Shape;
         *   (properties?: pbcommon.PageInfo.$Properties): pbcommon.PageInfo;
         * }}
         */
        PageInfo.create = function(properties) {
            return new PageInfo(properties);
        };

        /**
         * Encodes the specified PageInfo message. Does not implicitly {@link pbcommon.PageInfo.verify|verify} messages.
         * @function encode
         * @memberof pbcommon.PageInfo
         * @static
         * @param {pbcommon.PageInfo.$Properties} message PageInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PageInfo.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.page != null && $Object.hasOwnProperty.call(message, "page") && message.page !== 0)
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.page);
            if (message.pageSize != null && $Object.hasOwnProperty.call(message, "pageSize") && message.pageSize !== 0)
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.pageSize);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (var i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified PageInfo message, length delimited. Does not implicitly {@link pbcommon.PageInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbcommon.PageInfo
         * @static
         * @param {pbcommon.PageInfo.$Properties} message PageInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PageInfo.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a PageInfo message from the specified reader or buffer.
         * @function decode
         * @memberof pbcommon.PageInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbcommon.PageInfo & pbcommon.PageInfo.$Shape} PageInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PageInfo.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.pbcommon.PageInfo();
            while (reader.pos < end) {
                var start = reader.pos;
                var tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                var wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.page = value;
                        else
                            delete message.page;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.pageSize = value;
                        else
                            delete message.pageSize;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a PageInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbcommon.PageInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbcommon.PageInfo & pbcommon.PageInfo.$Shape} PageInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PageInfo.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.size());
        };

        /**
         * Verifies a PageInfo message.
         * @function verify
         * @memberof pbcommon.PageInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PageInfo.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.page != null && $Object.hasOwnProperty.call(message, "page"))
                if (!$util.isInteger(message.page))
                    return "page: integer expected";
            if (message.pageSize != null && $Object.hasOwnProperty.call(message, "pageSize"))
                if (!$util.isInteger(message.pageSize))
                    return "pageSize: integer expected";
            return null;
        };

        /**
         * Creates a PageInfo message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbcommon.PageInfo
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbcommon.PageInfo} PageInfo
         */
        PageInfo.fromObject = function (object, _depth) {
            if (object instanceof $root.pbcommon.PageInfo)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".pbcommon.PageInfo: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var message = new $root.pbcommon.PageInfo();
            if (object.page != null)
                if ($Number(object.page) !== 0)
                    message.page = object.page | 0;
            if (object.pageSize != null)
                if ($Number(object.pageSize) !== 0)
                    message.pageSize = object.pageSize | 0;
            return message;
        };

        /**
         * Creates a plain object from a PageInfo message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbcommon.PageInfo
         * @static
         * @param {pbcommon.PageInfo} message PageInfo
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PageInfo.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var object = {};
            if (options.defaults) {
                object.page = 0;
                object.pageSize = 0;
            }
            if (message.page != null && $Object.hasOwnProperty.call(message, "page"))
                object.page = message.page;
            if (message.pageSize != null && $Object.hasOwnProperty.call(message, "pageSize"))
                object.pageSize = message.pageSize;
            return object;
        };

        /**
         * Converts this PageInfo to JSON.
         * @function toJSON
         * @memberof pbcommon.PageInfo
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PageInfo.prototype.toJSON = function() {
            return PageInfo.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for PageInfo
         * @function getTypeUrl
         * @memberof pbcommon.PageInfo
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        PageInfo.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/pbcommon.PageInfo";
        };

        return PageInfo;
    })();

    pbcommon.IdArgsWithPageInfo = (function() {

        /**
         * Properties of an IdArgsWithPageInfo.
         * @typedef {Object} pbcommon.IdArgsWithPageInfo.$Properties
         * @property {pbcommon.IdArgs.$Properties|null} [idArgs] IdArgsWithPageInfo idArgs
         * @property {pbcommon.PageInfo.$Properties|null} [pageInfo] IdArgsWithPageInfo pageInfo
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of an IdArgsWithPageInfo.
         * @memberof pbcommon
         * @interface IIdArgsWithPageInfo
         * @augments pbcommon.IdArgsWithPageInfo.$Properties
         * @deprecated Use pbcommon.IdArgsWithPageInfo.$Properties instead.
         */

        /**
         * Shape of an IdArgsWithPageInfo.
         * @typedef {pbcommon.IdArgsWithPageInfo.$Properties} pbcommon.IdArgsWithPageInfo.$Shape
         */

        /**
         * Constructs a new IdArgsWithPageInfo.
         * @memberof pbcommon
         * @classdesc Represents an IdArgsWithPageInfo.
         * @constructor
         * @param {pbcommon.IdArgsWithPageInfo.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        var IdArgsWithPageInfo = function (properties) {
            if (properties)
                for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * IdArgsWithPageInfo idArgs.
         * @member {pbcommon.IdArgs.$Properties|null|undefined} idArgs
         * @memberof pbcommon.IdArgsWithPageInfo
         * @instance
         */
        IdArgsWithPageInfo.prototype.idArgs = null;

        /**
         * IdArgsWithPageInfo pageInfo.
         * @member {pbcommon.PageInfo.$Properties|null|undefined} pageInfo
         * @memberof pbcommon.IdArgsWithPageInfo
         * @instance
         */
        IdArgsWithPageInfo.prototype.pageInfo = null;

        /**
         * Creates a new IdArgsWithPageInfo instance using the specified properties.
         * @function create
         * @memberof pbcommon.IdArgsWithPageInfo
         * @static
         * @param {pbcommon.IdArgsWithPageInfo.$Properties=} [properties] Properties to set
         * @returns {pbcommon.IdArgsWithPageInfo} IdArgsWithPageInfo instance
         * @type {{
         *   (properties: pbcommon.IdArgsWithPageInfo.$Shape): pbcommon.IdArgsWithPageInfo & pbcommon.IdArgsWithPageInfo.$Shape;
         *   (properties?: pbcommon.IdArgsWithPageInfo.$Properties): pbcommon.IdArgsWithPageInfo;
         * }}
         */
        IdArgsWithPageInfo.create = function(properties) {
            return new IdArgsWithPageInfo(properties);
        };

        /**
         * Encodes the specified IdArgsWithPageInfo message. Does not implicitly {@link pbcommon.IdArgsWithPageInfo.verify|verify} messages.
         * @function encode
         * @memberof pbcommon.IdArgsWithPageInfo
         * @static
         * @param {pbcommon.IdArgsWithPageInfo.$Properties} message IdArgsWithPageInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        IdArgsWithPageInfo.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.idArgs != null && $Object.hasOwnProperty.call(message, "idArgs"))
                $root.pbcommon.IdArgs.encode(message.idArgs, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.pageInfo != null && $Object.hasOwnProperty.call(message, "pageInfo"))
                $root.pbcommon.PageInfo.encode(message.pageInfo, writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (var i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified IdArgsWithPageInfo message, length delimited. Does not implicitly {@link pbcommon.IdArgsWithPageInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbcommon.IdArgsWithPageInfo
         * @static
         * @param {pbcommon.IdArgsWithPageInfo.$Properties} message IdArgsWithPageInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        IdArgsWithPageInfo.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes an IdArgsWithPageInfo message from the specified reader or buffer.
         * @function decode
         * @memberof pbcommon.IdArgsWithPageInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbcommon.IdArgsWithPageInfo & pbcommon.IdArgsWithPageInfo.$Shape} IdArgsWithPageInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        IdArgsWithPageInfo.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.pbcommon.IdArgsWithPageInfo();
            while (reader.pos < end) {
                var start = reader.pos;
                var tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                var wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        message.idArgs = $root.pbcommon.IdArgs.decode(reader, reader.size(), $undefined, _depth + 1, message.idArgs);
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        message.pageInfo = $root.pbcommon.PageInfo.decode(reader, reader.size(), $undefined, _depth + 1, message.pageInfo);
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes an IdArgsWithPageInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbcommon.IdArgsWithPageInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbcommon.IdArgsWithPageInfo & pbcommon.IdArgsWithPageInfo.$Shape} IdArgsWithPageInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        IdArgsWithPageInfo.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.size());
        };

        /**
         * Verifies an IdArgsWithPageInfo message.
         * @function verify
         * @memberof pbcommon.IdArgsWithPageInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        IdArgsWithPageInfo.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.idArgs != null && $Object.hasOwnProperty.call(message, "idArgs")) {
                var error = $root.pbcommon.IdArgs.verify(message.idArgs, _depth + 1);
                if (error)
                    return "idArgs." + error;
            }
            if (message.pageInfo != null && $Object.hasOwnProperty.call(message, "pageInfo")) {
                var error = $root.pbcommon.PageInfo.verify(message.pageInfo, _depth + 1);
                if (error)
                    return "pageInfo." + error;
            }
            return null;
        };

        /**
         * Creates an IdArgsWithPageInfo message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbcommon.IdArgsWithPageInfo
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbcommon.IdArgsWithPageInfo} IdArgsWithPageInfo
         */
        IdArgsWithPageInfo.fromObject = function (object, _depth) {
            if (object instanceof $root.pbcommon.IdArgsWithPageInfo)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".pbcommon.IdArgsWithPageInfo: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var message = new $root.pbcommon.IdArgsWithPageInfo();
            if (object.idArgs != null) {
                if (!$util.isObject(object.idArgs))
                    throw $TypeError(".pbcommon.IdArgsWithPageInfo.idArgs: object expected");
                message.idArgs = $root.pbcommon.IdArgs.fromObject(object.idArgs, _depth + 1);
            }
            if (object.pageInfo != null) {
                if (!$util.isObject(object.pageInfo))
                    throw $TypeError(".pbcommon.IdArgsWithPageInfo.pageInfo: object expected");
                message.pageInfo = $root.pbcommon.PageInfo.fromObject(object.pageInfo, _depth + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from an IdArgsWithPageInfo message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbcommon.IdArgsWithPageInfo
         * @static
         * @param {pbcommon.IdArgsWithPageInfo} message IdArgsWithPageInfo
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        IdArgsWithPageInfo.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var object = {};
            if (options.defaults) {
                object.idArgs = null;
                object.pageInfo = null;
            }
            if (message.idArgs != null && $Object.hasOwnProperty.call(message, "idArgs"))
                object.idArgs = $root.pbcommon.IdArgs.toObject(message.idArgs, options, _depth + 1);
            if (message.pageInfo != null && $Object.hasOwnProperty.call(message, "pageInfo"))
                object.pageInfo = $root.pbcommon.PageInfo.toObject(message.pageInfo, options, _depth + 1);
            return object;
        };

        /**
         * Converts this IdArgsWithPageInfo to JSON.
         * @function toJSON
         * @memberof pbcommon.IdArgsWithPageInfo
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        IdArgsWithPageInfo.prototype.toJSON = function() {
            return IdArgsWithPageInfo.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for IdArgsWithPageInfo
         * @function getTypeUrl
         * @memberof pbcommon.IdArgsWithPageInfo
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        IdArgsWithPageInfo.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/pbcommon.IdArgsWithPageInfo";
        };

        return IdArgsWithPageInfo;
    })();

    pbcommon.Empty = (function() {

        /**
         * Properties of an Empty.
         * @typedef {Object} pbcommon.Empty.$Properties
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of an Empty.
         * @memberof pbcommon
         * @interface IEmpty
         * @augments pbcommon.Empty.$Properties
         * @deprecated Use pbcommon.Empty.$Properties instead.
         */

        /**
         * Shape of an Empty.
         * @typedef {pbcommon.Empty.$Properties} pbcommon.Empty.$Shape
         */

        /**
         * Constructs a new Empty.
         * @memberof pbcommon
         * @classdesc Represents an Empty.
         * @constructor
         * @param {pbcommon.Empty.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        var Empty = function (properties) {
            if (properties)
                for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * Creates a new Empty instance using the specified properties.
         * @function create
         * @memberof pbcommon.Empty
         * @static
         * @param {pbcommon.Empty.$Properties=} [properties] Properties to set
         * @returns {pbcommon.Empty} Empty instance
         * @type {{
         *   (properties: pbcommon.Empty.$Shape): pbcommon.Empty & pbcommon.Empty.$Shape;
         *   (properties?: pbcommon.Empty.$Properties): pbcommon.Empty;
         * }}
         */
        Empty.create = function(properties) {
            return new Empty(properties);
        };

        /**
         * Encodes the specified Empty message. Does not implicitly {@link pbcommon.Empty.verify|verify} messages.
         * @function encode
         * @memberof pbcommon.Empty
         * @static
         * @param {pbcommon.Empty.$Properties} message Empty message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Empty.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (var i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Empty message, length delimited. Does not implicitly {@link pbcommon.Empty.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbcommon.Empty
         * @static
         * @param {pbcommon.Empty.$Properties} message Empty message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Empty.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes an Empty message from the specified reader or buffer.
         * @function decode
         * @memberof pbcommon.Empty
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbcommon.Empty & pbcommon.Empty.$Shape} Empty
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Empty.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var end, message;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.pbcommon.Empty();
            while (reader.pos < end) {
                var start = reader.pos;
                var tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                reader.skipType(tag & 7, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes an Empty message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbcommon.Empty
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbcommon.Empty & pbcommon.Empty.$Shape} Empty
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Empty.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.size());
        };

        /**
         * Verifies an Empty message.
         * @function verify
         * @memberof pbcommon.Empty
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Empty.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            return null;
        };

        /**
         * Creates an Empty message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbcommon.Empty
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbcommon.Empty} Empty
         */
        Empty.fromObject = function (object, _depth) {
            if (object instanceof $root.pbcommon.Empty)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".pbcommon.Empty: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            return new $root.pbcommon.Empty();
        };

        /**
         * Creates a plain object from an Empty message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbcommon.Empty
         * @static
         * @param {pbcommon.Empty} message Empty
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Empty.toObject = function () {
            return {};
        };

        /**
         * Converts this Empty to JSON.
         * @function toJSON
         * @memberof pbcommon.Empty
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Empty.prototype.toJSON = function() {
            return Empty.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Empty
         * @function getTypeUrl
         * @memberof pbcommon.Empty
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Empty.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/pbcommon.Empty";
        };

        return Empty;
    })();

    pbcommon.PrivilegeTip = (function() {

        /**
         * Properties of a PrivilegeTip.
         * @typedef {Object} pbcommon.PrivilegeTip.$Properties
         * @property {string|null} [title] PrivilegeTip title
         * @property {string|null} [beginTime] PrivilegeTip beginTime
         * @property {number|Long|null} [duration] PrivilegeTip duration
         * @property {string|null} [reason] PrivilegeTip reason
         * @property {string|null} [deviceUuid] PrivilegeTip deviceUuid
         * @property {string|null} [endTime] PrivilegeTip endTime
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a PrivilegeTip.
         * @memberof pbcommon
         * @interface IPrivilegeTip
         * @augments pbcommon.PrivilegeTip.$Properties
         * @deprecated Use pbcommon.PrivilegeTip.$Properties instead.
         */

        /**
         * Shape of a PrivilegeTip.
         * @typedef {pbcommon.PrivilegeTip.$Properties} pbcommon.PrivilegeTip.$Shape
         */

        /**
         * Constructs a new PrivilegeTip.
         * @memberof pbcommon
         * @classdesc Represents a PrivilegeTip.
         * @constructor
         * @param {pbcommon.PrivilegeTip.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        var PrivilegeTip = function (properties) {
            if (properties)
                for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * PrivilegeTip title.
         * @member {string} title
         * @memberof pbcommon.PrivilegeTip
         * @instance
         */
        PrivilegeTip.prototype.title = "";

        /**
         * PrivilegeTip beginTime.
         * @member {string} beginTime
         * @memberof pbcommon.PrivilegeTip
         * @instance
         */
        PrivilegeTip.prototype.beginTime = "";

        /**
         * PrivilegeTip duration.
         * @member {number|Long} duration
         * @memberof pbcommon.PrivilegeTip
         * @instance
         */
        PrivilegeTip.prototype.duration = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PrivilegeTip reason.
         * @member {string} reason
         * @memberof pbcommon.PrivilegeTip
         * @instance
         */
        PrivilegeTip.prototype.reason = "";

        /**
         * PrivilegeTip deviceUuid.
         * @member {string} deviceUuid
         * @memberof pbcommon.PrivilegeTip
         * @instance
         */
        PrivilegeTip.prototype.deviceUuid = "";

        /**
         * PrivilegeTip endTime.
         * @member {string} endTime
         * @memberof pbcommon.PrivilegeTip
         * @instance
         */
        PrivilegeTip.prototype.endTime = "";

        /**
         * Creates a new PrivilegeTip instance using the specified properties.
         * @function create
         * @memberof pbcommon.PrivilegeTip
         * @static
         * @param {pbcommon.PrivilegeTip.$Properties=} [properties] Properties to set
         * @returns {pbcommon.PrivilegeTip} PrivilegeTip instance
         * @type {{
         *   (properties: pbcommon.PrivilegeTip.$Shape): pbcommon.PrivilegeTip & pbcommon.PrivilegeTip.$Shape;
         *   (properties?: pbcommon.PrivilegeTip.$Properties): pbcommon.PrivilegeTip;
         * }}
         */
        PrivilegeTip.create = function(properties) {
            return new PrivilegeTip(properties);
        };

        /**
         * Encodes the specified PrivilegeTip message. Does not implicitly {@link pbcommon.PrivilegeTip.verify|verify} messages.
         * @function encode
         * @memberof pbcommon.PrivilegeTip
         * @static
         * @param {pbcommon.PrivilegeTip.$Properties} message PrivilegeTip message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PrivilegeTip.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.title != null && $Object.hasOwnProperty.call(message, "title") && message.title !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.title);
            if (message.beginTime != null && $Object.hasOwnProperty.call(message, "beginTime") && message.beginTime !== "")
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.beginTime);
            if (message.duration != null && $Object.hasOwnProperty.call(message, "duration") && (typeof message.duration === "object" ? message.duration.low || message.duration.high : message.duration !== 0))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.duration);
            if (message.reason != null && $Object.hasOwnProperty.call(message, "reason") && message.reason !== "")
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.reason);
            if (message.deviceUuid != null && $Object.hasOwnProperty.call(message, "deviceUuid") && message.deviceUuid !== "")
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.deviceUuid);
            if (message.endTime != null && $Object.hasOwnProperty.call(message, "endTime") && message.endTime !== "")
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.endTime);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (var i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified PrivilegeTip message, length delimited. Does not implicitly {@link pbcommon.PrivilegeTip.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbcommon.PrivilegeTip
         * @static
         * @param {pbcommon.PrivilegeTip.$Properties} message PrivilegeTip message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PrivilegeTip.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a PrivilegeTip message from the specified reader or buffer.
         * @function decode
         * @memberof pbcommon.PrivilegeTip
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbcommon.PrivilegeTip & pbcommon.PrivilegeTip.$Shape} PrivilegeTip
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PrivilegeTip.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.pbcommon.PrivilegeTip();
            while (reader.pos < end) {
                var start = reader.pos;
                var tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                var wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.title = value;
                        else
                            delete message.title;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.beginTime = value;
                        else
                            delete message.beginTime;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.duration = value;
                        else
                            delete message.duration;
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.reason = value;
                        else
                            delete message.reason;
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.deviceUuid = value;
                        else
                            delete message.deviceUuid;
                        continue;
                    }
                case 6: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.endTime = value;
                        else
                            delete message.endTime;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a PrivilegeTip message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbcommon.PrivilegeTip
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbcommon.PrivilegeTip & pbcommon.PrivilegeTip.$Shape} PrivilegeTip
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PrivilegeTip.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.size());
        };

        /**
         * Verifies a PrivilegeTip message.
         * @function verify
         * @memberof pbcommon.PrivilegeTip
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PrivilegeTip.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.title != null && $Object.hasOwnProperty.call(message, "title"))
                if (!$util.isString(message.title))
                    return "title: string expected";
            if (message.beginTime != null && $Object.hasOwnProperty.call(message, "beginTime"))
                if (!$util.isString(message.beginTime))
                    return "beginTime: string expected";
            if (message.duration != null && $Object.hasOwnProperty.call(message, "duration"))
                if (!$util.isInteger(message.duration) && !(message.duration && $util.isInteger(message.duration.low) && $util.isInteger(message.duration.high)))
                    return "duration: integer|Long expected";
            if (message.reason != null && $Object.hasOwnProperty.call(message, "reason"))
                if (!$util.isString(message.reason))
                    return "reason: string expected";
            if (message.deviceUuid != null && $Object.hasOwnProperty.call(message, "deviceUuid"))
                if (!$util.isString(message.deviceUuid))
                    return "deviceUuid: string expected";
            if (message.endTime != null && $Object.hasOwnProperty.call(message, "endTime"))
                if (!$util.isString(message.endTime))
                    return "endTime: string expected";
            return null;
        };

        /**
         * Creates a PrivilegeTip message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbcommon.PrivilegeTip
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbcommon.PrivilegeTip} PrivilegeTip
         */
        PrivilegeTip.fromObject = function (object, _depth) {
            if (object instanceof $root.pbcommon.PrivilegeTip)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".pbcommon.PrivilegeTip: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var message = new $root.pbcommon.PrivilegeTip();
            if (object.title != null)
                if (typeof object.title !== "string" || object.title.length)
                    message.title = $String(object.title);
            if (object.beginTime != null)
                if (typeof object.beginTime !== "string" || object.beginTime.length)
                    message.beginTime = $String(object.beginTime);
            if (object.duration != null)
                if (typeof object.duration === "object" ? object.duration.low || object.duration.high : $Number(object.duration) !== 0)
                    if ($util.Long)
                        message.duration = $util.Long.fromValue(object.duration, false);
                    else if (typeof object.duration === "string")
                        message.duration = $parseInt(object.duration, 10);
                    else if (typeof object.duration === "number")
                        message.duration = object.duration;
                    else if (typeof object.duration === "object")
                        message.duration = new $util.LongBits(object.duration.low >>> 0, object.duration.high >>> 0).toNumber();
            if (object.reason != null)
                if (typeof object.reason !== "string" || object.reason.length)
                    message.reason = $String(object.reason);
            if (object.deviceUuid != null)
                if (typeof object.deviceUuid !== "string" || object.deviceUuid.length)
                    message.deviceUuid = $String(object.deviceUuid);
            if (object.endTime != null)
                if (typeof object.endTime !== "string" || object.endTime.length)
                    message.endTime = $String(object.endTime);
            return message;
        };

        /**
         * Creates a plain object from a PrivilegeTip message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbcommon.PrivilegeTip
         * @static
         * @param {pbcommon.PrivilegeTip} message PrivilegeTip
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PrivilegeTip.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var object = {};
            if (options.defaults) {
                object.title = "";
                object.beginTime = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.duration = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.duration = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.reason = "";
                object.deviceUuid = "";
                object.endTime = "";
            }
            if (message.title != null && $Object.hasOwnProperty.call(message, "title"))
                object.title = message.title;
            if (message.beginTime != null && $Object.hasOwnProperty.call(message, "beginTime"))
                object.beginTime = message.beginTime;
            if (message.duration != null && $Object.hasOwnProperty.call(message, "duration"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.duration = typeof message.duration === "number" ? $BigInt(message.duration) : $util.Long.fromBits(message.duration.low >>> 0, message.duration.high >>> 0, false).toBigInt();
                else if (typeof message.duration === "number")
                    object.duration = options.longs === $String ? $String(message.duration) : message.duration;
                else
                    object.duration = options.longs === $String ? $util.Long.prototype.toString.call(message.duration) : options.longs === $Number ? new $util.LongBits(message.duration.low >>> 0, message.duration.high >>> 0).toNumber() : message.duration;
            if (message.reason != null && $Object.hasOwnProperty.call(message, "reason"))
                object.reason = message.reason;
            if (message.deviceUuid != null && $Object.hasOwnProperty.call(message, "deviceUuid"))
                object.deviceUuid = message.deviceUuid;
            if (message.endTime != null && $Object.hasOwnProperty.call(message, "endTime"))
                object.endTime = message.endTime;
            return object;
        };

        /**
         * Converts this PrivilegeTip to JSON.
         * @function toJSON
         * @memberof pbcommon.PrivilegeTip
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PrivilegeTip.prototype.toJSON = function() {
            return PrivilegeTip.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for PrivilegeTip
         * @function getTypeUrl
         * @memberof pbcommon.PrivilegeTip
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        PrivilegeTip.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/pbcommon.PrivilegeTip";
        };

        return PrivilegeTip;
    })();

    return pbcommon;
})();

$root.pbPoints = (function() {

    /**
     * Namespace pbPoints.
     * @exports pbPoints
     * @namespace
     */
    var pbPoints = {};

    pbPoints.PointsAccountModel = (function() {

        /**
         * Properties of a PointsAccountModel.
         * @typedef {Object} pbPoints.PointsAccountModel.$Properties
         * @property {number|Long|null} [id] PointsAccountModel id
         * @property {string|null} [createdAt] PointsAccountModel createdAt
         * @property {string|null} [updatedAt] PointsAccountModel updatedAt
         * @property {number|Long|null} [companyId] PointsAccountModel companyId
         * @property {number|Long|null} [userId] PointsAccountModel userId
         * @property {number|Long|null} [balance] PointsAccountModel balance
         * @property {number|Long|null} [frozen] PointsAccountModel frozen
         * @property {number|Long|null} [totalEarned] PointsAccountModel totalEarned
         * @property {number|Long|null} [totalSpent] PointsAccountModel totalSpent
         * @property {number|null} [version] PointsAccountModel version
         * @property {number|null} [status] PointsAccountModel status
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a PointsAccountModel.
         * @memberof pbPoints
         * @interface IPointsAccountModel
         * @augments pbPoints.PointsAccountModel.$Properties
         * @deprecated Use pbPoints.PointsAccountModel.$Properties instead.
         */

        /**
         * Shape of a PointsAccountModel.
         * @typedef {pbPoints.PointsAccountModel.$Properties} pbPoints.PointsAccountModel.$Shape
         */

        /**
         * Constructs a new PointsAccountModel.
         * @memberof pbPoints
         * @classdesc Represents a PointsAccountModel.
         * @constructor
         * @param {pbPoints.PointsAccountModel.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        var PointsAccountModel = function (properties) {
            if (properties)
                for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * PointsAccountModel id.
         * @member {number|Long} id
         * @memberof pbPoints.PointsAccountModel
         * @instance
         */
        PointsAccountModel.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PointsAccountModel createdAt.
         * @member {string} createdAt
         * @memberof pbPoints.PointsAccountModel
         * @instance
         */
        PointsAccountModel.prototype.createdAt = "";

        /**
         * PointsAccountModel updatedAt.
         * @member {string} updatedAt
         * @memberof pbPoints.PointsAccountModel
         * @instance
         */
        PointsAccountModel.prototype.updatedAt = "";

        /**
         * PointsAccountModel companyId.
         * @member {number|Long} companyId
         * @memberof pbPoints.PointsAccountModel
         * @instance
         */
        PointsAccountModel.prototype.companyId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PointsAccountModel userId.
         * @member {number|Long} userId
         * @memberof pbPoints.PointsAccountModel
         * @instance
         */
        PointsAccountModel.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PointsAccountModel balance.
         * @member {number|Long} balance
         * @memberof pbPoints.PointsAccountModel
         * @instance
         */
        PointsAccountModel.prototype.balance = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PointsAccountModel frozen.
         * @member {number|Long} frozen
         * @memberof pbPoints.PointsAccountModel
         * @instance
         */
        PointsAccountModel.prototype.frozen = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PointsAccountModel totalEarned.
         * @member {number|Long} totalEarned
         * @memberof pbPoints.PointsAccountModel
         * @instance
         */
        PointsAccountModel.prototype.totalEarned = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PointsAccountModel totalSpent.
         * @member {number|Long} totalSpent
         * @memberof pbPoints.PointsAccountModel
         * @instance
         */
        PointsAccountModel.prototype.totalSpent = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PointsAccountModel version.
         * @member {number} version
         * @memberof pbPoints.PointsAccountModel
         * @instance
         */
        PointsAccountModel.prototype.version = 0;

        /**
         * PointsAccountModel status.
         * @member {number} status
         * @memberof pbPoints.PointsAccountModel
         * @instance
         */
        PointsAccountModel.prototype.status = 0;

        /**
         * Creates a new PointsAccountModel instance using the specified properties.
         * @function create
         * @memberof pbPoints.PointsAccountModel
         * @static
         * @param {pbPoints.PointsAccountModel.$Properties=} [properties] Properties to set
         * @returns {pbPoints.PointsAccountModel} PointsAccountModel instance
         * @type {{
         *   (properties: pbPoints.PointsAccountModel.$Shape): pbPoints.PointsAccountModel & pbPoints.PointsAccountModel.$Shape;
         *   (properties?: pbPoints.PointsAccountModel.$Properties): pbPoints.PointsAccountModel;
         * }}
         */
        PointsAccountModel.create = function(properties) {
            return new PointsAccountModel(properties);
        };

        /**
         * Encodes the specified PointsAccountModel message. Does not implicitly {@link pbPoints.PointsAccountModel.verify|verify} messages.
         * @function encode
         * @memberof pbPoints.PointsAccountModel
         * @static
         * @param {pbPoints.PointsAccountModel.$Properties} message PointsAccountModel message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PointsAccountModel.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.id != null && $Object.hasOwnProperty.call(message, "id") && (typeof message.id === "object" ? message.id.low || message.id.high : message.id !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.createdAt != null && $Object.hasOwnProperty.call(message, "createdAt") && message.createdAt !== "")
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.createdAt);
            if (message.updatedAt != null && $Object.hasOwnProperty.call(message, "updatedAt") && message.updatedAt !== "")
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.updatedAt);
            if (message.companyId != null && $Object.hasOwnProperty.call(message, "companyId") && (typeof message.companyId === "object" ? message.companyId.low || message.companyId.high : message.companyId !== 0))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.companyId);
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId") && (typeof message.userId === "object" ? message.userId.low || message.userId.high : message.userId !== 0))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.userId);
            if (message.balance != null && $Object.hasOwnProperty.call(message, "balance") && (typeof message.balance === "object" ? message.balance.low || message.balance.high : message.balance !== 0))
                writer.uint32(/* id 6, wireType 0 =*/48).int64(message.balance);
            if (message.frozen != null && $Object.hasOwnProperty.call(message, "frozen") && (typeof message.frozen === "object" ? message.frozen.low || message.frozen.high : message.frozen !== 0))
                writer.uint32(/* id 7, wireType 0 =*/56).int64(message.frozen);
            if (message.totalEarned != null && $Object.hasOwnProperty.call(message, "totalEarned") && (typeof message.totalEarned === "object" ? message.totalEarned.low || message.totalEarned.high : message.totalEarned !== 0))
                writer.uint32(/* id 8, wireType 0 =*/64).int64(message.totalEarned);
            if (message.totalSpent != null && $Object.hasOwnProperty.call(message, "totalSpent") && (typeof message.totalSpent === "object" ? message.totalSpent.low || message.totalSpent.high : message.totalSpent !== 0))
                writer.uint32(/* id 9, wireType 0 =*/72).int64(message.totalSpent);
            if (message.version != null && $Object.hasOwnProperty.call(message, "version") && message.version !== 0)
                writer.uint32(/* id 10, wireType 0 =*/80).int32(message.version);
            if (message.status != null && $Object.hasOwnProperty.call(message, "status") && message.status !== 0)
                writer.uint32(/* id 11, wireType 0 =*/88).int32(message.status);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (var i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified PointsAccountModel message, length delimited. Does not implicitly {@link pbPoints.PointsAccountModel.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbPoints.PointsAccountModel
         * @static
         * @param {pbPoints.PointsAccountModel.$Properties} message PointsAccountModel message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PointsAccountModel.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a PointsAccountModel message from the specified reader or buffer.
         * @function decode
         * @memberof pbPoints.PointsAccountModel
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbPoints.PointsAccountModel & pbPoints.PointsAccountModel.$Shape} PointsAccountModel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PointsAccountModel.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.pbPoints.PointsAccountModel();
            while (reader.pos < end) {
                var start = reader.pos;
                var tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                var wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.id = value;
                        else
                            delete message.id;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.createdAt = value;
                        else
                            delete message.createdAt;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.updatedAt = value;
                        else
                            delete message.updatedAt;
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.companyId = value;
                        else
                            delete message.companyId;
                        continue;
                    }
                case 5: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.userId = value;
                        else
                            delete message.userId;
                        continue;
                    }
                case 6: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.balance = value;
                        else
                            delete message.balance;
                        continue;
                    }
                case 7: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.frozen = value;
                        else
                            delete message.frozen;
                        continue;
                    }
                case 8: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.totalEarned = value;
                        else
                            delete message.totalEarned;
                        continue;
                    }
                case 9: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.totalSpent = value;
                        else
                            delete message.totalSpent;
                        continue;
                    }
                case 10: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.version = value;
                        else
                            delete message.version;
                        continue;
                    }
                case 11: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.status = value;
                        else
                            delete message.status;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a PointsAccountModel message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbPoints.PointsAccountModel
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbPoints.PointsAccountModel & pbPoints.PointsAccountModel.$Shape} PointsAccountModel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PointsAccountModel.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.size());
        };

        /**
         * Verifies a PointsAccountModel message.
         * @function verify
         * @memberof pbPoints.PointsAccountModel
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PointsAccountModel.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.createdAt != null && $Object.hasOwnProperty.call(message, "createdAt"))
                if (!$util.isString(message.createdAt))
                    return "createdAt: string expected";
            if (message.updatedAt != null && $Object.hasOwnProperty.call(message, "updatedAt"))
                if (!$util.isString(message.updatedAt))
                    return "updatedAt: string expected";
            if (message.companyId != null && $Object.hasOwnProperty.call(message, "companyId"))
                if (!$util.isInteger(message.companyId) && !(message.companyId && $util.isInteger(message.companyId.low) && $util.isInteger(message.companyId.high)))
                    return "companyId: integer|Long expected";
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.balance != null && $Object.hasOwnProperty.call(message, "balance"))
                if (!$util.isInteger(message.balance) && !(message.balance && $util.isInteger(message.balance.low) && $util.isInteger(message.balance.high)))
                    return "balance: integer|Long expected";
            if (message.frozen != null && $Object.hasOwnProperty.call(message, "frozen"))
                if (!$util.isInteger(message.frozen) && !(message.frozen && $util.isInteger(message.frozen.low) && $util.isInteger(message.frozen.high)))
                    return "frozen: integer|Long expected";
            if (message.totalEarned != null && $Object.hasOwnProperty.call(message, "totalEarned"))
                if (!$util.isInteger(message.totalEarned) && !(message.totalEarned && $util.isInteger(message.totalEarned.low) && $util.isInteger(message.totalEarned.high)))
                    return "totalEarned: integer|Long expected";
            if (message.totalSpent != null && $Object.hasOwnProperty.call(message, "totalSpent"))
                if (!$util.isInteger(message.totalSpent) && !(message.totalSpent && $util.isInteger(message.totalSpent.low) && $util.isInteger(message.totalSpent.high)))
                    return "totalSpent: integer|Long expected";
            if (message.version != null && $Object.hasOwnProperty.call(message, "version"))
                if (!$util.isInteger(message.version))
                    return "version: integer expected";
            if (message.status != null && $Object.hasOwnProperty.call(message, "status"))
                if (!$util.isInteger(message.status))
                    return "status: integer expected";
            return null;
        };

        /**
         * Creates a PointsAccountModel message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbPoints.PointsAccountModel
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbPoints.PointsAccountModel} PointsAccountModel
         */
        PointsAccountModel.fromObject = function (object, _depth) {
            if (object instanceof $root.pbPoints.PointsAccountModel)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".pbPoints.PointsAccountModel: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var message = new $root.pbPoints.PointsAccountModel();
            if (object.id != null)
                if (typeof object.id === "object" ? object.id.low || object.id.high : $Number(object.id) !== 0)
                    if ($util.Long)
                        message.id = $util.Long.fromValue(object.id, false);
                    else if (typeof object.id === "string")
                        message.id = $parseInt(object.id, 10);
                    else if (typeof object.id === "number")
                        message.id = object.id;
                    else if (typeof object.id === "object")
                        message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber();
            if (object.createdAt != null)
                if (typeof object.createdAt !== "string" || object.createdAt.length)
                    message.createdAt = $String(object.createdAt);
            if (object.updatedAt != null)
                if (typeof object.updatedAt !== "string" || object.updatedAt.length)
                    message.updatedAt = $String(object.updatedAt);
            if (object.companyId != null)
                if (typeof object.companyId === "object" ? object.companyId.low || object.companyId.high : $Number(object.companyId) !== 0)
                    if ($util.Long)
                        message.companyId = $util.Long.fromValue(object.companyId, false);
                    else if (typeof object.companyId === "string")
                        message.companyId = $parseInt(object.companyId, 10);
                    else if (typeof object.companyId === "number")
                        message.companyId = object.companyId;
                    else if (typeof object.companyId === "object")
                        message.companyId = new $util.LongBits(object.companyId.low >>> 0, object.companyId.high >>> 0).toNumber();
            if (object.userId != null)
                if (typeof object.userId === "object" ? object.userId.low || object.userId.high : $Number(object.userId) !== 0)
                    if ($util.Long)
                        message.userId = $util.Long.fromValue(object.userId, false);
                    else if (typeof object.userId === "string")
                        message.userId = $parseInt(object.userId, 10);
                    else if (typeof object.userId === "number")
                        message.userId = object.userId;
                    else if (typeof object.userId === "object")
                        message.userId = new $util.LongBits(object.userId.low >>> 0, object.userId.high >>> 0).toNumber();
            if (object.balance != null)
                if (typeof object.balance === "object" ? object.balance.low || object.balance.high : $Number(object.balance) !== 0)
                    if ($util.Long)
                        message.balance = $util.Long.fromValue(object.balance, false);
                    else if (typeof object.balance === "string")
                        message.balance = $parseInt(object.balance, 10);
                    else if (typeof object.balance === "number")
                        message.balance = object.balance;
                    else if (typeof object.balance === "object")
                        message.balance = new $util.LongBits(object.balance.low >>> 0, object.balance.high >>> 0).toNumber();
            if (object.frozen != null)
                if (typeof object.frozen === "object" ? object.frozen.low || object.frozen.high : $Number(object.frozen) !== 0)
                    if ($util.Long)
                        message.frozen = $util.Long.fromValue(object.frozen, false);
                    else if (typeof object.frozen === "string")
                        message.frozen = $parseInt(object.frozen, 10);
                    else if (typeof object.frozen === "number")
                        message.frozen = object.frozen;
                    else if (typeof object.frozen === "object")
                        message.frozen = new $util.LongBits(object.frozen.low >>> 0, object.frozen.high >>> 0).toNumber();
            if (object.totalEarned != null)
                if (typeof object.totalEarned === "object" ? object.totalEarned.low || object.totalEarned.high : $Number(object.totalEarned) !== 0)
                    if ($util.Long)
                        message.totalEarned = $util.Long.fromValue(object.totalEarned, false);
                    else if (typeof object.totalEarned === "string")
                        message.totalEarned = $parseInt(object.totalEarned, 10);
                    else if (typeof object.totalEarned === "number")
                        message.totalEarned = object.totalEarned;
                    else if (typeof object.totalEarned === "object")
                        message.totalEarned = new $util.LongBits(object.totalEarned.low >>> 0, object.totalEarned.high >>> 0).toNumber();
            if (object.totalSpent != null)
                if (typeof object.totalSpent === "object" ? object.totalSpent.low || object.totalSpent.high : $Number(object.totalSpent) !== 0)
                    if ($util.Long)
                        message.totalSpent = $util.Long.fromValue(object.totalSpent, false);
                    else if (typeof object.totalSpent === "string")
                        message.totalSpent = $parseInt(object.totalSpent, 10);
                    else if (typeof object.totalSpent === "number")
                        message.totalSpent = object.totalSpent;
                    else if (typeof object.totalSpent === "object")
                        message.totalSpent = new $util.LongBits(object.totalSpent.low >>> 0, object.totalSpent.high >>> 0).toNumber();
            if (object.version != null)
                if ($Number(object.version) !== 0)
                    message.version = object.version | 0;
            if (object.status != null)
                if ($Number(object.status) !== 0)
                    message.status = object.status | 0;
            return message;
        };

        /**
         * Creates a plain object from a PointsAccountModel message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbPoints.PointsAccountModel
         * @static
         * @param {pbPoints.PointsAccountModel} message PointsAccountModel
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PointsAccountModel.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.id = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.id = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.createdAt = "";
                object.updatedAt = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.companyId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.companyId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.userId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.userId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.balance = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.balance = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.frozen = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.frozen = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.totalEarned = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.totalEarned = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.totalSpent = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.totalSpent = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.version = 0;
                object.status = 0;
            }
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.id = typeof message.id === "number" ? $BigInt(message.id) : $util.Long.fromBits(message.id.low >>> 0, message.id.high >>> 0, false).toBigInt();
                else if (typeof message.id === "number")
                    object.id = options.longs === $String ? $String(message.id) : message.id;
                else
                    object.id = options.longs === $String ? $util.Long.prototype.toString.call(message.id) : options.longs === $Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber() : message.id;
            if (message.createdAt != null && $Object.hasOwnProperty.call(message, "createdAt"))
                object.createdAt = message.createdAt;
            if (message.updatedAt != null && $Object.hasOwnProperty.call(message, "updatedAt"))
                object.updatedAt = message.updatedAt;
            if (message.companyId != null && $Object.hasOwnProperty.call(message, "companyId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.companyId = typeof message.companyId === "number" ? $BigInt(message.companyId) : $util.Long.fromBits(message.companyId.low >>> 0, message.companyId.high >>> 0, false).toBigInt();
                else if (typeof message.companyId === "number")
                    object.companyId = options.longs === $String ? $String(message.companyId) : message.companyId;
                else
                    object.companyId = options.longs === $String ? $util.Long.prototype.toString.call(message.companyId) : options.longs === $Number ? new $util.LongBits(message.companyId.low >>> 0, message.companyId.high >>> 0).toNumber() : message.companyId;
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.userId = typeof message.userId === "number" ? $BigInt(message.userId) : $util.Long.fromBits(message.userId.low >>> 0, message.userId.high >>> 0, false).toBigInt();
                else if (typeof message.userId === "number")
                    object.userId = options.longs === $String ? $String(message.userId) : message.userId;
                else
                    object.userId = options.longs === $String ? $util.Long.prototype.toString.call(message.userId) : options.longs === $Number ? new $util.LongBits(message.userId.low >>> 0, message.userId.high >>> 0).toNumber() : message.userId;
            if (message.balance != null && $Object.hasOwnProperty.call(message, "balance"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.balance = typeof message.balance === "number" ? $BigInt(message.balance) : $util.Long.fromBits(message.balance.low >>> 0, message.balance.high >>> 0, false).toBigInt();
                else if (typeof message.balance === "number")
                    object.balance = options.longs === $String ? $String(message.balance) : message.balance;
                else
                    object.balance = options.longs === $String ? $util.Long.prototype.toString.call(message.balance) : options.longs === $Number ? new $util.LongBits(message.balance.low >>> 0, message.balance.high >>> 0).toNumber() : message.balance;
            if (message.frozen != null && $Object.hasOwnProperty.call(message, "frozen"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.frozen = typeof message.frozen === "number" ? $BigInt(message.frozen) : $util.Long.fromBits(message.frozen.low >>> 0, message.frozen.high >>> 0, false).toBigInt();
                else if (typeof message.frozen === "number")
                    object.frozen = options.longs === $String ? $String(message.frozen) : message.frozen;
                else
                    object.frozen = options.longs === $String ? $util.Long.prototype.toString.call(message.frozen) : options.longs === $Number ? new $util.LongBits(message.frozen.low >>> 0, message.frozen.high >>> 0).toNumber() : message.frozen;
            if (message.totalEarned != null && $Object.hasOwnProperty.call(message, "totalEarned"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.totalEarned = typeof message.totalEarned === "number" ? $BigInt(message.totalEarned) : $util.Long.fromBits(message.totalEarned.low >>> 0, message.totalEarned.high >>> 0, false).toBigInt();
                else if (typeof message.totalEarned === "number")
                    object.totalEarned = options.longs === $String ? $String(message.totalEarned) : message.totalEarned;
                else
                    object.totalEarned = options.longs === $String ? $util.Long.prototype.toString.call(message.totalEarned) : options.longs === $Number ? new $util.LongBits(message.totalEarned.low >>> 0, message.totalEarned.high >>> 0).toNumber() : message.totalEarned;
            if (message.totalSpent != null && $Object.hasOwnProperty.call(message, "totalSpent"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.totalSpent = typeof message.totalSpent === "number" ? $BigInt(message.totalSpent) : $util.Long.fromBits(message.totalSpent.low >>> 0, message.totalSpent.high >>> 0, false).toBigInt();
                else if (typeof message.totalSpent === "number")
                    object.totalSpent = options.longs === $String ? $String(message.totalSpent) : message.totalSpent;
                else
                    object.totalSpent = options.longs === $String ? $util.Long.prototype.toString.call(message.totalSpent) : options.longs === $Number ? new $util.LongBits(message.totalSpent.low >>> 0, message.totalSpent.high >>> 0).toNumber() : message.totalSpent;
            if (message.version != null && $Object.hasOwnProperty.call(message, "version"))
                object.version = message.version;
            if (message.status != null && $Object.hasOwnProperty.call(message, "status"))
                object.status = message.status;
            return object;
        };

        /**
         * Converts this PointsAccountModel to JSON.
         * @function toJSON
         * @memberof pbPoints.PointsAccountModel
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PointsAccountModel.prototype.toJSON = function() {
            return PointsAccountModel.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for PointsAccountModel
         * @function getTypeUrl
         * @memberof pbPoints.PointsAccountModel
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        PointsAccountModel.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/pbPoints.PointsAccountModel";
        };

        return PointsAccountModel;
    })();

    pbPoints.PointsTransactionModel = (function() {

        /**
         * Properties of a PointsTransactionModel.
         * @typedef {Object} pbPoints.PointsTransactionModel.$Properties
         * @property {number|Long|null} [id] PointsTransactionModel id
         * @property {string|null} [createdAt] PointsTransactionModel createdAt
         * @property {string|null} [updatedAt] PointsTransactionModel updatedAt
         * @property {number|Long|null} [companyId] PointsTransactionModel companyId
         * @property {number|Long|null} [userId] PointsTransactionModel userId
         * @property {number|Long|null} [amount] PointsTransactionModel amount
         * @property {number|Long|null} [balanceAfter] PointsTransactionModel balanceAfter
         * @property {number|null} [type] PointsTransactionModel type
         * @property {string|null} [bizType] PointsTransactionModel bizType
         * @property {string|null} [bizId] PointsTransactionModel bizId
         * @property {string|null} [description] PointsTransactionModel description
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a PointsTransactionModel.
         * @memberof pbPoints
         * @interface IPointsTransactionModel
         * @augments pbPoints.PointsTransactionModel.$Properties
         * @deprecated Use pbPoints.PointsTransactionModel.$Properties instead.
         */

        /**
         * Shape of a PointsTransactionModel.
         * @typedef {pbPoints.PointsTransactionModel.$Properties} pbPoints.PointsTransactionModel.$Shape
         */

        /**
         * Constructs a new PointsTransactionModel.
         * @memberof pbPoints
         * @classdesc Represents a PointsTransactionModel.
         * @constructor
         * @param {pbPoints.PointsTransactionModel.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        var PointsTransactionModel = function (properties) {
            if (properties)
                for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * PointsTransactionModel id.
         * @member {number|Long} id
         * @memberof pbPoints.PointsTransactionModel
         * @instance
         */
        PointsTransactionModel.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PointsTransactionModel createdAt.
         * @member {string} createdAt
         * @memberof pbPoints.PointsTransactionModel
         * @instance
         */
        PointsTransactionModel.prototype.createdAt = "";

        /**
         * PointsTransactionModel updatedAt.
         * @member {string} updatedAt
         * @memberof pbPoints.PointsTransactionModel
         * @instance
         */
        PointsTransactionModel.prototype.updatedAt = "";

        /**
         * PointsTransactionModel companyId.
         * @member {number|Long} companyId
         * @memberof pbPoints.PointsTransactionModel
         * @instance
         */
        PointsTransactionModel.prototype.companyId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PointsTransactionModel userId.
         * @member {number|Long} userId
         * @memberof pbPoints.PointsTransactionModel
         * @instance
         */
        PointsTransactionModel.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PointsTransactionModel amount.
         * @member {number|Long} amount
         * @memberof pbPoints.PointsTransactionModel
         * @instance
         */
        PointsTransactionModel.prototype.amount = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PointsTransactionModel balanceAfter.
         * @member {number|Long} balanceAfter
         * @memberof pbPoints.PointsTransactionModel
         * @instance
         */
        PointsTransactionModel.prototype.balanceAfter = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PointsTransactionModel type.
         * @member {number} type
         * @memberof pbPoints.PointsTransactionModel
         * @instance
         */
        PointsTransactionModel.prototype.type = 0;

        /**
         * PointsTransactionModel bizType.
         * @member {string} bizType
         * @memberof pbPoints.PointsTransactionModel
         * @instance
         */
        PointsTransactionModel.prototype.bizType = "";

        /**
         * PointsTransactionModel bizId.
         * @member {string} bizId
         * @memberof pbPoints.PointsTransactionModel
         * @instance
         */
        PointsTransactionModel.prototype.bizId = "";

        /**
         * PointsTransactionModel description.
         * @member {string} description
         * @memberof pbPoints.PointsTransactionModel
         * @instance
         */
        PointsTransactionModel.prototype.description = "";

        /**
         * Creates a new PointsTransactionModel instance using the specified properties.
         * @function create
         * @memberof pbPoints.PointsTransactionModel
         * @static
         * @param {pbPoints.PointsTransactionModel.$Properties=} [properties] Properties to set
         * @returns {pbPoints.PointsTransactionModel} PointsTransactionModel instance
         * @type {{
         *   (properties: pbPoints.PointsTransactionModel.$Shape): pbPoints.PointsTransactionModel & pbPoints.PointsTransactionModel.$Shape;
         *   (properties?: pbPoints.PointsTransactionModel.$Properties): pbPoints.PointsTransactionModel;
         * }}
         */
        PointsTransactionModel.create = function(properties) {
            return new PointsTransactionModel(properties);
        };

        /**
         * Encodes the specified PointsTransactionModel message. Does not implicitly {@link pbPoints.PointsTransactionModel.verify|verify} messages.
         * @function encode
         * @memberof pbPoints.PointsTransactionModel
         * @static
         * @param {pbPoints.PointsTransactionModel.$Properties} message PointsTransactionModel message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PointsTransactionModel.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.id != null && $Object.hasOwnProperty.call(message, "id") && (typeof message.id === "object" ? message.id.low || message.id.high : message.id !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.createdAt != null && $Object.hasOwnProperty.call(message, "createdAt") && message.createdAt !== "")
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.createdAt);
            if (message.updatedAt != null && $Object.hasOwnProperty.call(message, "updatedAt") && message.updatedAt !== "")
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.updatedAt);
            if (message.companyId != null && $Object.hasOwnProperty.call(message, "companyId") && (typeof message.companyId === "object" ? message.companyId.low || message.companyId.high : message.companyId !== 0))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.companyId);
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId") && (typeof message.userId === "object" ? message.userId.low || message.userId.high : message.userId !== 0))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.userId);
            if (message.amount != null && $Object.hasOwnProperty.call(message, "amount") && (typeof message.amount === "object" ? message.amount.low || message.amount.high : message.amount !== 0))
                writer.uint32(/* id 6, wireType 0 =*/48).int64(message.amount);
            if (message.balanceAfter != null && $Object.hasOwnProperty.call(message, "balanceAfter") && (typeof message.balanceAfter === "object" ? message.balanceAfter.low || message.balanceAfter.high : message.balanceAfter !== 0))
                writer.uint32(/* id 7, wireType 0 =*/56).int64(message.balanceAfter);
            if (message.type != null && $Object.hasOwnProperty.call(message, "type") && message.type !== 0)
                writer.uint32(/* id 8, wireType 0 =*/64).int32(message.type);
            if (message.bizType != null && $Object.hasOwnProperty.call(message, "bizType") && message.bizType !== "")
                writer.uint32(/* id 9, wireType 2 =*/74).string(message.bizType);
            if (message.bizId != null && $Object.hasOwnProperty.call(message, "bizId") && message.bizId !== "")
                writer.uint32(/* id 10, wireType 2 =*/82).string(message.bizId);
            if (message.description != null && $Object.hasOwnProperty.call(message, "description") && message.description !== "")
                writer.uint32(/* id 11, wireType 2 =*/90).string(message.description);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (var i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified PointsTransactionModel message, length delimited. Does not implicitly {@link pbPoints.PointsTransactionModel.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbPoints.PointsTransactionModel
         * @static
         * @param {pbPoints.PointsTransactionModel.$Properties} message PointsTransactionModel message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PointsTransactionModel.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a PointsTransactionModel message from the specified reader or buffer.
         * @function decode
         * @memberof pbPoints.PointsTransactionModel
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbPoints.PointsTransactionModel & pbPoints.PointsTransactionModel.$Shape} PointsTransactionModel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PointsTransactionModel.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.pbPoints.PointsTransactionModel();
            while (reader.pos < end) {
                var start = reader.pos;
                var tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                var wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.id = value;
                        else
                            delete message.id;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.createdAt = value;
                        else
                            delete message.createdAt;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.updatedAt = value;
                        else
                            delete message.updatedAt;
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.companyId = value;
                        else
                            delete message.companyId;
                        continue;
                    }
                case 5: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.userId = value;
                        else
                            delete message.userId;
                        continue;
                    }
                case 6: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.amount = value;
                        else
                            delete message.amount;
                        continue;
                    }
                case 7: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.balanceAfter = value;
                        else
                            delete message.balanceAfter;
                        continue;
                    }
                case 8: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.type = value;
                        else
                            delete message.type;
                        continue;
                    }
                case 9: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.bizType = value;
                        else
                            delete message.bizType;
                        continue;
                    }
                case 10: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.bizId = value;
                        else
                            delete message.bizId;
                        continue;
                    }
                case 11: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.description = value;
                        else
                            delete message.description;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a PointsTransactionModel message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbPoints.PointsTransactionModel
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbPoints.PointsTransactionModel & pbPoints.PointsTransactionModel.$Shape} PointsTransactionModel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PointsTransactionModel.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.size());
        };

        /**
         * Verifies a PointsTransactionModel message.
         * @function verify
         * @memberof pbPoints.PointsTransactionModel
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PointsTransactionModel.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.createdAt != null && $Object.hasOwnProperty.call(message, "createdAt"))
                if (!$util.isString(message.createdAt))
                    return "createdAt: string expected";
            if (message.updatedAt != null && $Object.hasOwnProperty.call(message, "updatedAt"))
                if (!$util.isString(message.updatedAt))
                    return "updatedAt: string expected";
            if (message.companyId != null && $Object.hasOwnProperty.call(message, "companyId"))
                if (!$util.isInteger(message.companyId) && !(message.companyId && $util.isInteger(message.companyId.low) && $util.isInteger(message.companyId.high)))
                    return "companyId: integer|Long expected";
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.amount != null && $Object.hasOwnProperty.call(message, "amount"))
                if (!$util.isInteger(message.amount) && !(message.amount && $util.isInteger(message.amount.low) && $util.isInteger(message.amount.high)))
                    return "amount: integer|Long expected";
            if (message.balanceAfter != null && $Object.hasOwnProperty.call(message, "balanceAfter"))
                if (!$util.isInteger(message.balanceAfter) && !(message.balanceAfter && $util.isInteger(message.balanceAfter.low) && $util.isInteger(message.balanceAfter.high)))
                    return "balanceAfter: integer|Long expected";
            if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                if (!$util.isInteger(message.type))
                    return "type: integer expected";
            if (message.bizType != null && $Object.hasOwnProperty.call(message, "bizType"))
                if (!$util.isString(message.bizType))
                    return "bizType: string expected";
            if (message.bizId != null && $Object.hasOwnProperty.call(message, "bizId"))
                if (!$util.isString(message.bizId))
                    return "bizId: string expected";
            if (message.description != null && $Object.hasOwnProperty.call(message, "description"))
                if (!$util.isString(message.description))
                    return "description: string expected";
            return null;
        };

        /**
         * Creates a PointsTransactionModel message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbPoints.PointsTransactionModel
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbPoints.PointsTransactionModel} PointsTransactionModel
         */
        PointsTransactionModel.fromObject = function (object, _depth) {
            if (object instanceof $root.pbPoints.PointsTransactionModel)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".pbPoints.PointsTransactionModel: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var message = new $root.pbPoints.PointsTransactionModel();
            if (object.id != null)
                if (typeof object.id === "object" ? object.id.low || object.id.high : $Number(object.id) !== 0)
                    if ($util.Long)
                        message.id = $util.Long.fromValue(object.id, false);
                    else if (typeof object.id === "string")
                        message.id = $parseInt(object.id, 10);
                    else if (typeof object.id === "number")
                        message.id = object.id;
                    else if (typeof object.id === "object")
                        message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber();
            if (object.createdAt != null)
                if (typeof object.createdAt !== "string" || object.createdAt.length)
                    message.createdAt = $String(object.createdAt);
            if (object.updatedAt != null)
                if (typeof object.updatedAt !== "string" || object.updatedAt.length)
                    message.updatedAt = $String(object.updatedAt);
            if (object.companyId != null)
                if (typeof object.companyId === "object" ? object.companyId.low || object.companyId.high : $Number(object.companyId) !== 0)
                    if ($util.Long)
                        message.companyId = $util.Long.fromValue(object.companyId, false);
                    else if (typeof object.companyId === "string")
                        message.companyId = $parseInt(object.companyId, 10);
                    else if (typeof object.companyId === "number")
                        message.companyId = object.companyId;
                    else if (typeof object.companyId === "object")
                        message.companyId = new $util.LongBits(object.companyId.low >>> 0, object.companyId.high >>> 0).toNumber();
            if (object.userId != null)
                if (typeof object.userId === "object" ? object.userId.low || object.userId.high : $Number(object.userId) !== 0)
                    if ($util.Long)
                        message.userId = $util.Long.fromValue(object.userId, false);
                    else if (typeof object.userId === "string")
                        message.userId = $parseInt(object.userId, 10);
                    else if (typeof object.userId === "number")
                        message.userId = object.userId;
                    else if (typeof object.userId === "object")
                        message.userId = new $util.LongBits(object.userId.low >>> 0, object.userId.high >>> 0).toNumber();
            if (object.amount != null)
                if (typeof object.amount === "object" ? object.amount.low || object.amount.high : $Number(object.amount) !== 0)
                    if ($util.Long)
                        message.amount = $util.Long.fromValue(object.amount, false);
                    else if (typeof object.amount === "string")
                        message.amount = $parseInt(object.amount, 10);
                    else if (typeof object.amount === "number")
                        message.amount = object.amount;
                    else if (typeof object.amount === "object")
                        message.amount = new $util.LongBits(object.amount.low >>> 0, object.amount.high >>> 0).toNumber();
            if (object.balanceAfter != null)
                if (typeof object.balanceAfter === "object" ? object.balanceAfter.low || object.balanceAfter.high : $Number(object.balanceAfter) !== 0)
                    if ($util.Long)
                        message.balanceAfter = $util.Long.fromValue(object.balanceAfter, false);
                    else if (typeof object.balanceAfter === "string")
                        message.balanceAfter = $parseInt(object.balanceAfter, 10);
                    else if (typeof object.balanceAfter === "number")
                        message.balanceAfter = object.balanceAfter;
                    else if (typeof object.balanceAfter === "object")
                        message.balanceAfter = new $util.LongBits(object.balanceAfter.low >>> 0, object.balanceAfter.high >>> 0).toNumber();
            if (object.type != null)
                if ($Number(object.type) !== 0)
                    message.type = object.type | 0;
            if (object.bizType != null)
                if (typeof object.bizType !== "string" || object.bizType.length)
                    message.bizType = $String(object.bizType);
            if (object.bizId != null)
                if (typeof object.bizId !== "string" || object.bizId.length)
                    message.bizId = $String(object.bizId);
            if (object.description != null)
                if (typeof object.description !== "string" || object.description.length)
                    message.description = $String(object.description);
            return message;
        };

        /**
         * Creates a plain object from a PointsTransactionModel message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbPoints.PointsTransactionModel
         * @static
         * @param {pbPoints.PointsTransactionModel} message PointsTransactionModel
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PointsTransactionModel.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.id = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.id = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.createdAt = "";
                object.updatedAt = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.companyId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.companyId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.userId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.userId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.amount = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.amount = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.balanceAfter = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.balanceAfter = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.type = 0;
                object.bizType = "";
                object.bizId = "";
                object.description = "";
            }
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.id = typeof message.id === "number" ? $BigInt(message.id) : $util.Long.fromBits(message.id.low >>> 0, message.id.high >>> 0, false).toBigInt();
                else if (typeof message.id === "number")
                    object.id = options.longs === $String ? $String(message.id) : message.id;
                else
                    object.id = options.longs === $String ? $util.Long.prototype.toString.call(message.id) : options.longs === $Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber() : message.id;
            if (message.createdAt != null && $Object.hasOwnProperty.call(message, "createdAt"))
                object.createdAt = message.createdAt;
            if (message.updatedAt != null && $Object.hasOwnProperty.call(message, "updatedAt"))
                object.updatedAt = message.updatedAt;
            if (message.companyId != null && $Object.hasOwnProperty.call(message, "companyId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.companyId = typeof message.companyId === "number" ? $BigInt(message.companyId) : $util.Long.fromBits(message.companyId.low >>> 0, message.companyId.high >>> 0, false).toBigInt();
                else if (typeof message.companyId === "number")
                    object.companyId = options.longs === $String ? $String(message.companyId) : message.companyId;
                else
                    object.companyId = options.longs === $String ? $util.Long.prototype.toString.call(message.companyId) : options.longs === $Number ? new $util.LongBits(message.companyId.low >>> 0, message.companyId.high >>> 0).toNumber() : message.companyId;
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.userId = typeof message.userId === "number" ? $BigInt(message.userId) : $util.Long.fromBits(message.userId.low >>> 0, message.userId.high >>> 0, false).toBigInt();
                else if (typeof message.userId === "number")
                    object.userId = options.longs === $String ? $String(message.userId) : message.userId;
                else
                    object.userId = options.longs === $String ? $util.Long.prototype.toString.call(message.userId) : options.longs === $Number ? new $util.LongBits(message.userId.low >>> 0, message.userId.high >>> 0).toNumber() : message.userId;
            if (message.amount != null && $Object.hasOwnProperty.call(message, "amount"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.amount = typeof message.amount === "number" ? $BigInt(message.amount) : $util.Long.fromBits(message.amount.low >>> 0, message.amount.high >>> 0, false).toBigInt();
                else if (typeof message.amount === "number")
                    object.amount = options.longs === $String ? $String(message.amount) : message.amount;
                else
                    object.amount = options.longs === $String ? $util.Long.prototype.toString.call(message.amount) : options.longs === $Number ? new $util.LongBits(message.amount.low >>> 0, message.amount.high >>> 0).toNumber() : message.amount;
            if (message.balanceAfter != null && $Object.hasOwnProperty.call(message, "balanceAfter"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.balanceAfter = typeof message.balanceAfter === "number" ? $BigInt(message.balanceAfter) : $util.Long.fromBits(message.balanceAfter.low >>> 0, message.balanceAfter.high >>> 0, false).toBigInt();
                else if (typeof message.balanceAfter === "number")
                    object.balanceAfter = options.longs === $String ? $String(message.balanceAfter) : message.balanceAfter;
                else
                    object.balanceAfter = options.longs === $String ? $util.Long.prototype.toString.call(message.balanceAfter) : options.longs === $Number ? new $util.LongBits(message.balanceAfter.low >>> 0, message.balanceAfter.high >>> 0).toNumber() : message.balanceAfter;
            if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                object.type = message.type;
            if (message.bizType != null && $Object.hasOwnProperty.call(message, "bizType"))
                object.bizType = message.bizType;
            if (message.bizId != null && $Object.hasOwnProperty.call(message, "bizId"))
                object.bizId = message.bizId;
            if (message.description != null && $Object.hasOwnProperty.call(message, "description"))
                object.description = message.description;
            return object;
        };

        /**
         * Converts this PointsTransactionModel to JSON.
         * @function toJSON
         * @memberof pbPoints.PointsTransactionModel
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PointsTransactionModel.prototype.toJSON = function() {
            return PointsTransactionModel.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for PointsTransactionModel
         * @function getTypeUrl
         * @memberof pbPoints.PointsTransactionModel
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        PointsTransactionModel.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/pbPoints.PointsTransactionModel";
        };

        return PointsTransactionModel;
    })();

    pbPoints.GetPointsAccountArgs = (function() {

        /**
         * Properties of a GetPointsAccountArgs.
         * @typedef {Object} pbPoints.GetPointsAccountArgs.$Properties
         * @property {number|Long|null} [companyId] GetPointsAccountArgs companyId
         * @property {number|Long|null} [userId] GetPointsAccountArgs userId
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a GetPointsAccountArgs.
         * @memberof pbPoints
         * @interface IGetPointsAccountArgs
         * @augments pbPoints.GetPointsAccountArgs.$Properties
         * @deprecated Use pbPoints.GetPointsAccountArgs.$Properties instead.
         */

        /**
         * Shape of a GetPointsAccountArgs.
         * @typedef {pbPoints.GetPointsAccountArgs.$Properties} pbPoints.GetPointsAccountArgs.$Shape
         */

        /**
         * Constructs a new GetPointsAccountArgs.
         * @memberof pbPoints
         * @classdesc Represents a GetPointsAccountArgs.
         * @constructor
         * @param {pbPoints.GetPointsAccountArgs.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        var GetPointsAccountArgs = function (properties) {
            if (properties)
                for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * GetPointsAccountArgs companyId.
         * @member {number|Long} companyId
         * @memberof pbPoints.GetPointsAccountArgs
         * @instance
         */
        GetPointsAccountArgs.prototype.companyId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GetPointsAccountArgs userId.
         * @member {number|Long} userId
         * @memberof pbPoints.GetPointsAccountArgs
         * @instance
         */
        GetPointsAccountArgs.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new GetPointsAccountArgs instance using the specified properties.
         * @function create
         * @memberof pbPoints.GetPointsAccountArgs
         * @static
         * @param {pbPoints.GetPointsAccountArgs.$Properties=} [properties] Properties to set
         * @returns {pbPoints.GetPointsAccountArgs} GetPointsAccountArgs instance
         * @type {{
         *   (properties: pbPoints.GetPointsAccountArgs.$Shape): pbPoints.GetPointsAccountArgs & pbPoints.GetPointsAccountArgs.$Shape;
         *   (properties?: pbPoints.GetPointsAccountArgs.$Properties): pbPoints.GetPointsAccountArgs;
         * }}
         */
        GetPointsAccountArgs.create = function(properties) {
            return new GetPointsAccountArgs(properties);
        };

        /**
         * Encodes the specified GetPointsAccountArgs message. Does not implicitly {@link pbPoints.GetPointsAccountArgs.verify|verify} messages.
         * @function encode
         * @memberof pbPoints.GetPointsAccountArgs
         * @static
         * @param {pbPoints.GetPointsAccountArgs.$Properties} message GetPointsAccountArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetPointsAccountArgs.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.companyId != null && $Object.hasOwnProperty.call(message, "companyId") && (typeof message.companyId === "object" ? message.companyId.low || message.companyId.high : message.companyId !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.companyId);
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId") && (typeof message.userId === "object" ? message.userId.low || message.userId.high : message.userId !== 0))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (var i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified GetPointsAccountArgs message, length delimited. Does not implicitly {@link pbPoints.GetPointsAccountArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbPoints.GetPointsAccountArgs
         * @static
         * @param {pbPoints.GetPointsAccountArgs.$Properties} message GetPointsAccountArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetPointsAccountArgs.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a GetPointsAccountArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbPoints.GetPointsAccountArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbPoints.GetPointsAccountArgs & pbPoints.GetPointsAccountArgs.$Shape} GetPointsAccountArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetPointsAccountArgs.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.pbPoints.GetPointsAccountArgs();
            while (reader.pos < end) {
                var start = reader.pos;
                var tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                var wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.companyId = value;
                        else
                            delete message.companyId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.userId = value;
                        else
                            delete message.userId;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a GetPointsAccountArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbPoints.GetPointsAccountArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbPoints.GetPointsAccountArgs & pbPoints.GetPointsAccountArgs.$Shape} GetPointsAccountArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetPointsAccountArgs.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.size());
        };

        /**
         * Verifies a GetPointsAccountArgs message.
         * @function verify
         * @memberof pbPoints.GetPointsAccountArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetPointsAccountArgs.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.companyId != null && $Object.hasOwnProperty.call(message, "companyId"))
                if (!$util.isInteger(message.companyId) && !(message.companyId && $util.isInteger(message.companyId.low) && $util.isInteger(message.companyId.high)))
                    return "companyId: integer|Long expected";
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            return null;
        };

        /**
         * Creates a GetPointsAccountArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbPoints.GetPointsAccountArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbPoints.GetPointsAccountArgs} GetPointsAccountArgs
         */
        GetPointsAccountArgs.fromObject = function (object, _depth) {
            if (object instanceof $root.pbPoints.GetPointsAccountArgs)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".pbPoints.GetPointsAccountArgs: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var message = new $root.pbPoints.GetPointsAccountArgs();
            if (object.companyId != null)
                if (typeof object.companyId === "object" ? object.companyId.low || object.companyId.high : $Number(object.companyId) !== 0)
                    if ($util.Long)
                        message.companyId = $util.Long.fromValue(object.companyId, false);
                    else if (typeof object.companyId === "string")
                        message.companyId = $parseInt(object.companyId, 10);
                    else if (typeof object.companyId === "number")
                        message.companyId = object.companyId;
                    else if (typeof object.companyId === "object")
                        message.companyId = new $util.LongBits(object.companyId.low >>> 0, object.companyId.high >>> 0).toNumber();
            if (object.userId != null)
                if (typeof object.userId === "object" ? object.userId.low || object.userId.high : $Number(object.userId) !== 0)
                    if ($util.Long)
                        message.userId = $util.Long.fromValue(object.userId, false);
                    else if (typeof object.userId === "string")
                        message.userId = $parseInt(object.userId, 10);
                    else if (typeof object.userId === "number")
                        message.userId = object.userId;
                    else if (typeof object.userId === "object")
                        message.userId = new $util.LongBits(object.userId.low >>> 0, object.userId.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a GetPointsAccountArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbPoints.GetPointsAccountArgs
         * @static
         * @param {pbPoints.GetPointsAccountArgs} message GetPointsAccountArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetPointsAccountArgs.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.companyId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.companyId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.userId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.userId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.companyId != null && $Object.hasOwnProperty.call(message, "companyId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.companyId = typeof message.companyId === "number" ? $BigInt(message.companyId) : $util.Long.fromBits(message.companyId.low >>> 0, message.companyId.high >>> 0, false).toBigInt();
                else if (typeof message.companyId === "number")
                    object.companyId = options.longs === $String ? $String(message.companyId) : message.companyId;
                else
                    object.companyId = options.longs === $String ? $util.Long.prototype.toString.call(message.companyId) : options.longs === $Number ? new $util.LongBits(message.companyId.low >>> 0, message.companyId.high >>> 0).toNumber() : message.companyId;
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.userId = typeof message.userId === "number" ? $BigInt(message.userId) : $util.Long.fromBits(message.userId.low >>> 0, message.userId.high >>> 0, false).toBigInt();
                else if (typeof message.userId === "number")
                    object.userId = options.longs === $String ? $String(message.userId) : message.userId;
                else
                    object.userId = options.longs === $String ? $util.Long.prototype.toString.call(message.userId) : options.longs === $Number ? new $util.LongBits(message.userId.low >>> 0, message.userId.high >>> 0).toNumber() : message.userId;
            return object;
        };

        /**
         * Converts this GetPointsAccountArgs to JSON.
         * @function toJSON
         * @memberof pbPoints.GetPointsAccountArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetPointsAccountArgs.prototype.toJSON = function() {
            return GetPointsAccountArgs.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for GetPointsAccountArgs
         * @function getTypeUrl
         * @memberof pbPoints.GetPointsAccountArgs
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        GetPointsAccountArgs.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/pbPoints.GetPointsAccountArgs";
        };

        return GetPointsAccountArgs;
    })();

    pbPoints.PointsAccountReply = (function() {

        /**
         * Properties of a PointsAccountReply.
         * @typedef {Object} pbPoints.PointsAccountReply.$Properties
         * @property {pbcommon.EnumCode|null} [code] PointsAccountReply code
         * @property {string|null} [msg] PointsAccountReply msg
         * @property {pbPoints.PointsAccountModel.$Properties|null} [data] PointsAccountReply data
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a PointsAccountReply.
         * @memberof pbPoints
         * @interface IPointsAccountReply
         * @augments pbPoints.PointsAccountReply.$Properties
         * @deprecated Use pbPoints.PointsAccountReply.$Properties instead.
         */

        /**
         * Shape of a PointsAccountReply.
         * @typedef {pbPoints.PointsAccountReply.$Properties} pbPoints.PointsAccountReply.$Shape
         */

        /**
         * Constructs a new PointsAccountReply.
         * @memberof pbPoints
         * @classdesc Represents a PointsAccountReply.
         * @constructor
         * @param {pbPoints.PointsAccountReply.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        var PointsAccountReply = function (properties) {
            if (properties)
                for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * PointsAccountReply code.
         * @member {pbcommon.EnumCode} code
         * @memberof pbPoints.PointsAccountReply
         * @instance
         */
        PointsAccountReply.prototype.code = 0;

        /**
         * PointsAccountReply msg.
         * @member {string} msg
         * @memberof pbPoints.PointsAccountReply
         * @instance
         */
        PointsAccountReply.prototype.msg = "";

        /**
         * PointsAccountReply data.
         * @member {pbPoints.PointsAccountModel.$Properties|null|undefined} data
         * @memberof pbPoints.PointsAccountReply
         * @instance
         */
        PointsAccountReply.prototype.data = null;

        /**
         * Creates a new PointsAccountReply instance using the specified properties.
         * @function create
         * @memberof pbPoints.PointsAccountReply
         * @static
         * @param {pbPoints.PointsAccountReply.$Properties=} [properties] Properties to set
         * @returns {pbPoints.PointsAccountReply} PointsAccountReply instance
         * @type {{
         *   (properties: pbPoints.PointsAccountReply.$Shape): pbPoints.PointsAccountReply & pbPoints.PointsAccountReply.$Shape;
         *   (properties?: pbPoints.PointsAccountReply.$Properties): pbPoints.PointsAccountReply;
         * }}
         */
        PointsAccountReply.create = function(properties) {
            return new PointsAccountReply(properties);
        };

        /**
         * Encodes the specified PointsAccountReply message. Does not implicitly {@link pbPoints.PointsAccountReply.verify|verify} messages.
         * @function encode
         * @memberof pbPoints.PointsAccountReply
         * @static
         * @param {pbPoints.PointsAccountReply.$Properties} message PointsAccountReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PointsAccountReply.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.code != null && $Object.hasOwnProperty.call(message, "code") && message.code !== 0)
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.msg != null && $Object.hasOwnProperty.call(message, "msg") && message.msg !== "")
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.data != null && $Object.hasOwnProperty.call(message, "data"))
                $root.pbPoints.PointsAccountModel.encode(message.data, writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (var i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified PointsAccountReply message, length delimited. Does not implicitly {@link pbPoints.PointsAccountReply.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbPoints.PointsAccountReply
         * @static
         * @param {pbPoints.PointsAccountReply.$Properties} message PointsAccountReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PointsAccountReply.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a PointsAccountReply message from the specified reader or buffer.
         * @function decode
         * @memberof pbPoints.PointsAccountReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbPoints.PointsAccountReply & pbPoints.PointsAccountReply.$Shape} PointsAccountReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PointsAccountReply.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.pbPoints.PointsAccountReply();
            while (reader.pos < end) {
                var start = reader.pos;
                var tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                var wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.code = value;
                        else
                            delete message.code;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.msg = value;
                        else
                            delete message.msg;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        message.data = $root.pbPoints.PointsAccountModel.decode(reader, reader.size(), $undefined, _depth + 1, message.data);
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a PointsAccountReply message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbPoints.PointsAccountReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbPoints.PointsAccountReply & pbPoints.PointsAccountReply.$Shape} PointsAccountReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PointsAccountReply.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.size());
        };

        /**
         * Verifies a PointsAccountReply message.
         * @function verify
         * @memberof pbPoints.PointsAccountReply
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PointsAccountReply.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.code != null && $Object.hasOwnProperty.call(message, "code"))
                if (typeof message.code !== "number" || (message.code | 0) !== message.code)
                    return "code: enum value expected";
            if (message.msg != null && $Object.hasOwnProperty.call(message, "msg"))
                if (!$util.isString(message.msg))
                    return "msg: string expected";
            if (message.data != null && $Object.hasOwnProperty.call(message, "data")) {
                var error = $root.pbPoints.PointsAccountModel.verify(message.data, _depth + 1);
                if (error)
                    return "data." + error;
            }
            return null;
        };

        /**
         * Creates a PointsAccountReply message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbPoints.PointsAccountReply
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbPoints.PointsAccountReply} PointsAccountReply
         */
        PointsAccountReply.fromObject = function (object, _depth) {
            if (object instanceof $root.pbPoints.PointsAccountReply)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".pbPoints.PointsAccountReply: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var message = new $root.pbPoints.PointsAccountReply();
            if (object.code !== 0 && (typeof object.code !== "string" || $root.pbcommon.EnumCode[object.code] !== 0))
                switch (object.code) {
                case "None":
                case 0:
                    message.code = 0;
                    break;
                case "Success":
                case 200:
                    message.code = 200;
                    break;
                case "Forbidden":
                case 403:
                    message.code = 403;
                    break;
                case "Fail":
                case 500:
                    message.code = 500;
                    break;
                case "Unknown":
                case 501:
                    message.code = 501;
                    break;
                case "Internal":
                case 502:
                    message.code = 502;
                    break;
                case "Invalid":
                case 503:
                    message.code = 503;
                    break;
                case "InvalidParam":
                case 504:
                    message.code = 504;
                    break;
                case "ParamError":
                case 505:
                    message.code = 505;
                    break;
                case "TooManyRequests":
                case 511:
                    message.code = 511;
                    break;
                case "FindError":
                case 1001:
                    message.code = 1001;
                    break;
                case "CreateError":
                case 1002:
                    message.code = 1002;
                    break;
                case "DeleteError":
                case 1003:
                    message.code = 1003;
                    break;
                case "UpdateError":
                case 1004:
                    message.code = 1004;
                    break;
                case "InvalidToken":
                case 2002:
                    message.code = 2002;
                    break;
                case "InvalidSign":
                case 2003:
                    message.code = 2003;
                    break;
                case "NotLogin":
                case 2004:
                    message.code = 2004;
                    break;
                case "LoginTimeout":
                case 2005:
                    message.code = 2005;
                    break;
                case "LoginError":
                case 2006:
                    message.code = 2006;
                    break;
                case "LoginForbidden":
                case 2007:
                    message.code = 2007;
                    break;
                case "LoginExpired":
                case 2008:
                    message.code = 2008;
                    break;
                case "LoginInvalid":
                case 2009:
                    message.code = 2009;
                    break;
                case "LoginInvalidPassword":
                case 2010:
                    message.code = 2010;
                    break;
                case "LoginInvalidUsername":
                case 2011:
                    message.code = 2011;
                    break;
                case "LoginInvalidEmail":
                case 2012:
                    message.code = 2012;
                    break;
                case "LoginInvalidPhone":
                case 2013:
                    message.code = 2013;
                    break;
                case "LoginInvalidUsernameOrEmail":
                case 2014:
                    message.code = 2014;
                    break;
                case "LoginSocketRepeat":
                case 2015:
                    message.code = 2015;
                    break;
                case "RoleIsNotExist":
                case 3001:
                    message.code = 3001;
                    break;
                case "UserIsExist":
                case 3002:
                    message.code = 3002;
                    break;
                case "UserIsBan":
                case 3003:
                    message.code = 3003;
                    break;
                case "TalkIsBan":
                case 5001:
                    message.code = 5001;
                    break;
                case "EnterRoomErr":
                case 5002:
                    message.code = 5002;
                    break;
                case "HalaChatNeedBuy":
                case 10001:
                    message.code = 10001;
                    break;
                case "HalaPriceOutRange":
                case 10002:
                    message.code = 10002;
                    break;
                case "GamePhaseNotMatch":
                case 20001:
                    message.code = 20001;
                    break;
                case "GameNotStarted":
                case 20002:
                    message.code = 20002;
                    break;
                case "InsufficientBalance":
                case 20003:
                    message.code = 20003;
                    break;
                default:
                    if (typeof object.code === "number" && (object.code | 0) === object.code)
                        message.code = object.code;
                }
            if (object.msg != null)
                if (typeof object.msg !== "string" || object.msg.length)
                    message.msg = $String(object.msg);
            if (object.data != null) {
                if (!$util.isObject(object.data))
                    throw $TypeError(".pbPoints.PointsAccountReply.data: object expected");
                message.data = $root.pbPoints.PointsAccountModel.fromObject(object.data, _depth + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a PointsAccountReply message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbPoints.PointsAccountReply
         * @static
         * @param {pbPoints.PointsAccountReply} message PointsAccountReply
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PointsAccountReply.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var object = {};
            if (options.defaults) {
                object.code = options.enums === $String ? "None" : 0;
                object.msg = "";
                object.data = null;
            }
            if (message.code != null && $Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === $String ? $root.pbcommon.EnumCode[message.code] === $undefined ? message.code : $root.pbcommon.EnumCode[message.code] : message.code;
            if (message.msg != null && $Object.hasOwnProperty.call(message, "msg"))
                object.msg = message.msg;
            if (message.data != null && $Object.hasOwnProperty.call(message, "data"))
                object.data = $root.pbPoints.PointsAccountModel.toObject(message.data, options, _depth + 1);
            return object;
        };

        /**
         * Converts this PointsAccountReply to JSON.
         * @function toJSON
         * @memberof pbPoints.PointsAccountReply
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PointsAccountReply.prototype.toJSON = function() {
            return PointsAccountReply.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for PointsAccountReply
         * @function getTypeUrl
         * @memberof pbPoints.PointsAccountReply
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        PointsAccountReply.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/pbPoints.PointsAccountReply";
        };

        return PointsAccountReply;
    })();

    pbPoints.FindPointsTxListArgs = (function() {

        /**
         * Properties of a FindPointsTxListArgs.
         * @typedef {Object} pbPoints.FindPointsTxListArgs.$Properties
         * @property {pbcommon.PageInfo.$Properties|null} [pageInfo] FindPointsTxListArgs pageInfo
         * @property {number|Long|null} [companyId] FindPointsTxListArgs companyId
         * @property {number|Long|null} [userId] FindPointsTxListArgs userId
         * @property {number|null} [type] FindPointsTxListArgs type
         * @property {string|null} [bizType] FindPointsTxListArgs bizType
         * @property {string|null} [startCreatedAt] FindPointsTxListArgs startCreatedAt
         * @property {string|null} [endCreatedAt] FindPointsTxListArgs endCreatedAt
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a FindPointsTxListArgs.
         * @memberof pbPoints
         * @interface IFindPointsTxListArgs
         * @augments pbPoints.FindPointsTxListArgs.$Properties
         * @deprecated Use pbPoints.FindPointsTxListArgs.$Properties instead.
         */

        /**
         * Shape of a FindPointsTxListArgs.
         * @typedef {pbPoints.FindPointsTxListArgs.$Properties} pbPoints.FindPointsTxListArgs.$Shape
         */

        /**
         * Constructs a new FindPointsTxListArgs.
         * @memberof pbPoints
         * @classdesc Represents a FindPointsTxListArgs.
         * @constructor
         * @param {pbPoints.FindPointsTxListArgs.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        var FindPointsTxListArgs = function (properties) {
            if (properties)
                for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * FindPointsTxListArgs pageInfo.
         * @member {pbcommon.PageInfo.$Properties|null|undefined} pageInfo
         * @memberof pbPoints.FindPointsTxListArgs
         * @instance
         */
        FindPointsTxListArgs.prototype.pageInfo = null;

        /**
         * FindPointsTxListArgs companyId.
         * @member {number|Long} companyId
         * @memberof pbPoints.FindPointsTxListArgs
         * @instance
         */
        FindPointsTxListArgs.prototype.companyId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * FindPointsTxListArgs userId.
         * @member {number|Long} userId
         * @memberof pbPoints.FindPointsTxListArgs
         * @instance
         */
        FindPointsTxListArgs.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * FindPointsTxListArgs type.
         * @member {number} type
         * @memberof pbPoints.FindPointsTxListArgs
         * @instance
         */
        FindPointsTxListArgs.prototype.type = 0;

        /**
         * FindPointsTxListArgs bizType.
         * @member {string} bizType
         * @memberof pbPoints.FindPointsTxListArgs
         * @instance
         */
        FindPointsTxListArgs.prototype.bizType = "";

        /**
         * FindPointsTxListArgs startCreatedAt.
         * @member {string} startCreatedAt
         * @memberof pbPoints.FindPointsTxListArgs
         * @instance
         */
        FindPointsTxListArgs.prototype.startCreatedAt = "";

        /**
         * FindPointsTxListArgs endCreatedAt.
         * @member {string} endCreatedAt
         * @memberof pbPoints.FindPointsTxListArgs
         * @instance
         */
        FindPointsTxListArgs.prototype.endCreatedAt = "";

        /**
         * Creates a new FindPointsTxListArgs instance using the specified properties.
         * @function create
         * @memberof pbPoints.FindPointsTxListArgs
         * @static
         * @param {pbPoints.FindPointsTxListArgs.$Properties=} [properties] Properties to set
         * @returns {pbPoints.FindPointsTxListArgs} FindPointsTxListArgs instance
         * @type {{
         *   (properties: pbPoints.FindPointsTxListArgs.$Shape): pbPoints.FindPointsTxListArgs & pbPoints.FindPointsTxListArgs.$Shape;
         *   (properties?: pbPoints.FindPointsTxListArgs.$Properties): pbPoints.FindPointsTxListArgs;
         * }}
         */
        FindPointsTxListArgs.create = function(properties) {
            return new FindPointsTxListArgs(properties);
        };

        /**
         * Encodes the specified FindPointsTxListArgs message. Does not implicitly {@link pbPoints.FindPointsTxListArgs.verify|verify} messages.
         * @function encode
         * @memberof pbPoints.FindPointsTxListArgs
         * @static
         * @param {pbPoints.FindPointsTxListArgs.$Properties} message FindPointsTxListArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindPointsTxListArgs.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.pageInfo != null && $Object.hasOwnProperty.call(message, "pageInfo"))
                $root.pbcommon.PageInfo.encode(message.pageInfo, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.companyId != null && $Object.hasOwnProperty.call(message, "companyId") && (typeof message.companyId === "object" ? message.companyId.low || message.companyId.high : message.companyId !== 0))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.companyId);
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId") && (typeof message.userId === "object" ? message.userId.low || message.userId.high : message.userId !== 0))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.userId);
            if (message.type != null && $Object.hasOwnProperty.call(message, "type") && message.type !== 0)
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.type);
            if (message.bizType != null && $Object.hasOwnProperty.call(message, "bizType") && message.bizType !== "")
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.bizType);
            if (message.startCreatedAt != null && $Object.hasOwnProperty.call(message, "startCreatedAt") && message.startCreatedAt !== "")
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.startCreatedAt);
            if (message.endCreatedAt != null && $Object.hasOwnProperty.call(message, "endCreatedAt") && message.endCreatedAt !== "")
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.endCreatedAt);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (var i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified FindPointsTxListArgs message, length delimited. Does not implicitly {@link pbPoints.FindPointsTxListArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbPoints.FindPointsTxListArgs
         * @static
         * @param {pbPoints.FindPointsTxListArgs.$Properties} message FindPointsTxListArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindPointsTxListArgs.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a FindPointsTxListArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbPoints.FindPointsTxListArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbPoints.FindPointsTxListArgs & pbPoints.FindPointsTxListArgs.$Shape} FindPointsTxListArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindPointsTxListArgs.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.pbPoints.FindPointsTxListArgs();
            while (reader.pos < end) {
                var start = reader.pos;
                var tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                var wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        message.pageInfo = $root.pbcommon.PageInfo.decode(reader, reader.size(), $undefined, _depth + 1, message.pageInfo);
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.companyId = value;
                        else
                            delete message.companyId;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.userId = value;
                        else
                            delete message.userId;
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.type = value;
                        else
                            delete message.type;
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.bizType = value;
                        else
                            delete message.bizType;
                        continue;
                    }
                case 6: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.startCreatedAt = value;
                        else
                            delete message.startCreatedAt;
                        continue;
                    }
                case 7: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.endCreatedAt = value;
                        else
                            delete message.endCreatedAt;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a FindPointsTxListArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbPoints.FindPointsTxListArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbPoints.FindPointsTxListArgs & pbPoints.FindPointsTxListArgs.$Shape} FindPointsTxListArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindPointsTxListArgs.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.size());
        };

        /**
         * Verifies a FindPointsTxListArgs message.
         * @function verify
         * @memberof pbPoints.FindPointsTxListArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindPointsTxListArgs.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.pageInfo != null && $Object.hasOwnProperty.call(message, "pageInfo")) {
                var error = $root.pbcommon.PageInfo.verify(message.pageInfo, _depth + 1);
                if (error)
                    return "pageInfo." + error;
            }
            if (message.companyId != null && $Object.hasOwnProperty.call(message, "companyId"))
                if (!$util.isInteger(message.companyId) && !(message.companyId && $util.isInteger(message.companyId.low) && $util.isInteger(message.companyId.high)))
                    return "companyId: integer|Long expected";
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                if (!$util.isInteger(message.type))
                    return "type: integer expected";
            if (message.bizType != null && $Object.hasOwnProperty.call(message, "bizType"))
                if (!$util.isString(message.bizType))
                    return "bizType: string expected";
            if (message.startCreatedAt != null && $Object.hasOwnProperty.call(message, "startCreatedAt"))
                if (!$util.isString(message.startCreatedAt))
                    return "startCreatedAt: string expected";
            if (message.endCreatedAt != null && $Object.hasOwnProperty.call(message, "endCreatedAt"))
                if (!$util.isString(message.endCreatedAt))
                    return "endCreatedAt: string expected";
            return null;
        };

        /**
         * Creates a FindPointsTxListArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbPoints.FindPointsTxListArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbPoints.FindPointsTxListArgs} FindPointsTxListArgs
         */
        FindPointsTxListArgs.fromObject = function (object, _depth) {
            if (object instanceof $root.pbPoints.FindPointsTxListArgs)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".pbPoints.FindPointsTxListArgs: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var message = new $root.pbPoints.FindPointsTxListArgs();
            if (object.pageInfo != null) {
                if (!$util.isObject(object.pageInfo))
                    throw $TypeError(".pbPoints.FindPointsTxListArgs.pageInfo: object expected");
                message.pageInfo = $root.pbcommon.PageInfo.fromObject(object.pageInfo, _depth + 1);
            }
            if (object.companyId != null)
                if (typeof object.companyId === "object" ? object.companyId.low || object.companyId.high : $Number(object.companyId) !== 0)
                    if ($util.Long)
                        message.companyId = $util.Long.fromValue(object.companyId, false);
                    else if (typeof object.companyId === "string")
                        message.companyId = $parseInt(object.companyId, 10);
                    else if (typeof object.companyId === "number")
                        message.companyId = object.companyId;
                    else if (typeof object.companyId === "object")
                        message.companyId = new $util.LongBits(object.companyId.low >>> 0, object.companyId.high >>> 0).toNumber();
            if (object.userId != null)
                if (typeof object.userId === "object" ? object.userId.low || object.userId.high : $Number(object.userId) !== 0)
                    if ($util.Long)
                        message.userId = $util.Long.fromValue(object.userId, false);
                    else if (typeof object.userId === "string")
                        message.userId = $parseInt(object.userId, 10);
                    else if (typeof object.userId === "number")
                        message.userId = object.userId;
                    else if (typeof object.userId === "object")
                        message.userId = new $util.LongBits(object.userId.low >>> 0, object.userId.high >>> 0).toNumber();
            if (object.type != null)
                if ($Number(object.type) !== 0)
                    message.type = object.type | 0;
            if (object.bizType != null)
                if (typeof object.bizType !== "string" || object.bizType.length)
                    message.bizType = $String(object.bizType);
            if (object.startCreatedAt != null)
                if (typeof object.startCreatedAt !== "string" || object.startCreatedAt.length)
                    message.startCreatedAt = $String(object.startCreatedAt);
            if (object.endCreatedAt != null)
                if (typeof object.endCreatedAt !== "string" || object.endCreatedAt.length)
                    message.endCreatedAt = $String(object.endCreatedAt);
            return message;
        };

        /**
         * Creates a plain object from a FindPointsTxListArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbPoints.FindPointsTxListArgs
         * @static
         * @param {pbPoints.FindPointsTxListArgs} message FindPointsTxListArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindPointsTxListArgs.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var object = {};
            if (options.defaults) {
                object.pageInfo = null;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.companyId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.companyId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.userId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.userId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.type = 0;
                object.bizType = "";
                object.startCreatedAt = "";
                object.endCreatedAt = "";
            }
            if (message.pageInfo != null && $Object.hasOwnProperty.call(message, "pageInfo"))
                object.pageInfo = $root.pbcommon.PageInfo.toObject(message.pageInfo, options, _depth + 1);
            if (message.companyId != null && $Object.hasOwnProperty.call(message, "companyId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.companyId = typeof message.companyId === "number" ? $BigInt(message.companyId) : $util.Long.fromBits(message.companyId.low >>> 0, message.companyId.high >>> 0, false).toBigInt();
                else if (typeof message.companyId === "number")
                    object.companyId = options.longs === $String ? $String(message.companyId) : message.companyId;
                else
                    object.companyId = options.longs === $String ? $util.Long.prototype.toString.call(message.companyId) : options.longs === $Number ? new $util.LongBits(message.companyId.low >>> 0, message.companyId.high >>> 0).toNumber() : message.companyId;
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.userId = typeof message.userId === "number" ? $BigInt(message.userId) : $util.Long.fromBits(message.userId.low >>> 0, message.userId.high >>> 0, false).toBigInt();
                else if (typeof message.userId === "number")
                    object.userId = options.longs === $String ? $String(message.userId) : message.userId;
                else
                    object.userId = options.longs === $String ? $util.Long.prototype.toString.call(message.userId) : options.longs === $Number ? new $util.LongBits(message.userId.low >>> 0, message.userId.high >>> 0).toNumber() : message.userId;
            if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                object.type = message.type;
            if (message.bizType != null && $Object.hasOwnProperty.call(message, "bizType"))
                object.bizType = message.bizType;
            if (message.startCreatedAt != null && $Object.hasOwnProperty.call(message, "startCreatedAt"))
                object.startCreatedAt = message.startCreatedAt;
            if (message.endCreatedAt != null && $Object.hasOwnProperty.call(message, "endCreatedAt"))
                object.endCreatedAt = message.endCreatedAt;
            return object;
        };

        /**
         * Converts this FindPointsTxListArgs to JSON.
         * @function toJSON
         * @memberof pbPoints.FindPointsTxListArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindPointsTxListArgs.prototype.toJSON = function() {
            return FindPointsTxListArgs.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for FindPointsTxListArgs
         * @function getTypeUrl
         * @memberof pbPoints.FindPointsTxListArgs
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        FindPointsTxListArgs.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/pbPoints.FindPointsTxListArgs";
        };

        return FindPointsTxListArgs;
    })();

    pbPoints.FindPointsTxListReply = (function() {

        /**
         * Properties of a FindPointsTxListReply.
         * @typedef {Object} pbPoints.FindPointsTxListReply.$Properties
         * @property {pbcommon.EnumCode|null} [code] FindPointsTxListReply code
         * @property {string|null} [msg] FindPointsTxListReply msg
         * @property {Array.<pbPoints.PointsTransactionModel.$Properties>|null} [list] FindPointsTxListReply list
         * @property {number|Long|null} [total] FindPointsTxListReply total
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a FindPointsTxListReply.
         * @memberof pbPoints
         * @interface IFindPointsTxListReply
         * @augments pbPoints.FindPointsTxListReply.$Properties
         * @deprecated Use pbPoints.FindPointsTxListReply.$Properties instead.
         */

        /**
         * Shape of a FindPointsTxListReply.
         * @typedef {pbPoints.FindPointsTxListReply.$Properties} pbPoints.FindPointsTxListReply.$Shape
         */

        /**
         * Constructs a new FindPointsTxListReply.
         * @memberof pbPoints
         * @classdesc Represents a FindPointsTxListReply.
         * @constructor
         * @param {pbPoints.FindPointsTxListReply.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        var FindPointsTxListReply = function (properties) {
            this.list = [];
            if (properties)
                for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * FindPointsTxListReply code.
         * @member {pbcommon.EnumCode} code
         * @memberof pbPoints.FindPointsTxListReply
         * @instance
         */
        FindPointsTxListReply.prototype.code = 0;

        /**
         * FindPointsTxListReply msg.
         * @member {string} msg
         * @memberof pbPoints.FindPointsTxListReply
         * @instance
         */
        FindPointsTxListReply.prototype.msg = "";

        /**
         * FindPointsTxListReply list.
         * @member {Array.<pbPoints.PointsTransactionModel.$Properties>} list
         * @memberof pbPoints.FindPointsTxListReply
         * @instance
         */
        FindPointsTxListReply.prototype.list = $util.emptyArray;

        /**
         * FindPointsTxListReply total.
         * @member {number|Long} total
         * @memberof pbPoints.FindPointsTxListReply
         * @instance
         */
        FindPointsTxListReply.prototype.total = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new FindPointsTxListReply instance using the specified properties.
         * @function create
         * @memberof pbPoints.FindPointsTxListReply
         * @static
         * @param {pbPoints.FindPointsTxListReply.$Properties=} [properties] Properties to set
         * @returns {pbPoints.FindPointsTxListReply} FindPointsTxListReply instance
         * @type {{
         *   (properties: pbPoints.FindPointsTxListReply.$Shape): pbPoints.FindPointsTxListReply & pbPoints.FindPointsTxListReply.$Shape;
         *   (properties?: pbPoints.FindPointsTxListReply.$Properties): pbPoints.FindPointsTxListReply;
         * }}
         */
        FindPointsTxListReply.create = function(properties) {
            return new FindPointsTxListReply(properties);
        };

        /**
         * Encodes the specified FindPointsTxListReply message. Does not implicitly {@link pbPoints.FindPointsTxListReply.verify|verify} messages.
         * @function encode
         * @memberof pbPoints.FindPointsTxListReply
         * @static
         * @param {pbPoints.FindPointsTxListReply.$Properties} message FindPointsTxListReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindPointsTxListReply.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.code != null && $Object.hasOwnProperty.call(message, "code") && message.code !== 0)
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.msg != null && $Object.hasOwnProperty.call(message, "msg") && message.msg !== "")
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.list != null && message.list.length)
                for (var i = 0; i < message.list.length; ++i)
                    $root.pbPoints.PointsTransactionModel.encode(message.list[i], writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
            if (message.total != null && $Object.hasOwnProperty.call(message, "total") && (typeof message.total === "object" ? message.total.low || message.total.high : message.total !== 0))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.total);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (var i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified FindPointsTxListReply message, length delimited. Does not implicitly {@link pbPoints.FindPointsTxListReply.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbPoints.FindPointsTxListReply
         * @static
         * @param {pbPoints.FindPointsTxListReply.$Properties} message FindPointsTxListReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindPointsTxListReply.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a FindPointsTxListReply message from the specified reader or buffer.
         * @function decode
         * @memberof pbPoints.FindPointsTxListReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbPoints.FindPointsTxListReply & pbPoints.FindPointsTxListReply.$Shape} FindPointsTxListReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindPointsTxListReply.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.pbPoints.FindPointsTxListReply();
            while (reader.pos < end) {
                var start = reader.pos;
                var tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                var wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.code = value;
                        else
                            delete message.code;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.msg = value;
                        else
                            delete message.msg;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        if (!(message.list && message.list.length))
                            message.list = [];
                        message.list.push($root.pbPoints.PointsTransactionModel.decode(reader, reader.size(), $undefined, _depth + 1));
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.total = value;
                        else
                            delete message.total;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a FindPointsTxListReply message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbPoints.FindPointsTxListReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbPoints.FindPointsTxListReply & pbPoints.FindPointsTxListReply.$Shape} FindPointsTxListReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindPointsTxListReply.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.size());
        };

        /**
         * Verifies a FindPointsTxListReply message.
         * @function verify
         * @memberof pbPoints.FindPointsTxListReply
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindPointsTxListReply.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.code != null && $Object.hasOwnProperty.call(message, "code"))
                if (typeof message.code !== "number" || (message.code | 0) !== message.code)
                    return "code: enum value expected";
            if (message.msg != null && $Object.hasOwnProperty.call(message, "msg"))
                if (!$util.isString(message.msg))
                    return "msg: string expected";
            if (message.list != null && $Object.hasOwnProperty.call(message, "list")) {
                if (!$Array.isArray(message.list))
                    return "list: array expected";
                for (var i = 0; i < message.list.length; ++i) {
                    var error = $root.pbPoints.PointsTransactionModel.verify(message.list[i], _depth + 1);
                    if (error)
                        return "list." + error;
                }
            }
            if (message.total != null && $Object.hasOwnProperty.call(message, "total"))
                if (!$util.isInteger(message.total) && !(message.total && $util.isInteger(message.total.low) && $util.isInteger(message.total.high)))
                    return "total: integer|Long expected";
            return null;
        };

        /**
         * Creates a FindPointsTxListReply message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbPoints.FindPointsTxListReply
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbPoints.FindPointsTxListReply} FindPointsTxListReply
         */
        FindPointsTxListReply.fromObject = function (object, _depth) {
            if (object instanceof $root.pbPoints.FindPointsTxListReply)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".pbPoints.FindPointsTxListReply: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var message = new $root.pbPoints.FindPointsTxListReply();
            if (object.code !== 0 && (typeof object.code !== "string" || $root.pbcommon.EnumCode[object.code] !== 0))
                switch (object.code) {
                case "None":
                case 0:
                    message.code = 0;
                    break;
                case "Success":
                case 200:
                    message.code = 200;
                    break;
                case "Forbidden":
                case 403:
                    message.code = 403;
                    break;
                case "Fail":
                case 500:
                    message.code = 500;
                    break;
                case "Unknown":
                case 501:
                    message.code = 501;
                    break;
                case "Internal":
                case 502:
                    message.code = 502;
                    break;
                case "Invalid":
                case 503:
                    message.code = 503;
                    break;
                case "InvalidParam":
                case 504:
                    message.code = 504;
                    break;
                case "ParamError":
                case 505:
                    message.code = 505;
                    break;
                case "TooManyRequests":
                case 511:
                    message.code = 511;
                    break;
                case "FindError":
                case 1001:
                    message.code = 1001;
                    break;
                case "CreateError":
                case 1002:
                    message.code = 1002;
                    break;
                case "DeleteError":
                case 1003:
                    message.code = 1003;
                    break;
                case "UpdateError":
                case 1004:
                    message.code = 1004;
                    break;
                case "InvalidToken":
                case 2002:
                    message.code = 2002;
                    break;
                case "InvalidSign":
                case 2003:
                    message.code = 2003;
                    break;
                case "NotLogin":
                case 2004:
                    message.code = 2004;
                    break;
                case "LoginTimeout":
                case 2005:
                    message.code = 2005;
                    break;
                case "LoginError":
                case 2006:
                    message.code = 2006;
                    break;
                case "LoginForbidden":
                case 2007:
                    message.code = 2007;
                    break;
                case "LoginExpired":
                case 2008:
                    message.code = 2008;
                    break;
                case "LoginInvalid":
                case 2009:
                    message.code = 2009;
                    break;
                case "LoginInvalidPassword":
                case 2010:
                    message.code = 2010;
                    break;
                case "LoginInvalidUsername":
                case 2011:
                    message.code = 2011;
                    break;
                case "LoginInvalidEmail":
                case 2012:
                    message.code = 2012;
                    break;
                case "LoginInvalidPhone":
                case 2013:
                    message.code = 2013;
                    break;
                case "LoginInvalidUsernameOrEmail":
                case 2014:
                    message.code = 2014;
                    break;
                case "LoginSocketRepeat":
                case 2015:
                    message.code = 2015;
                    break;
                case "RoleIsNotExist":
                case 3001:
                    message.code = 3001;
                    break;
                case "UserIsExist":
                case 3002:
                    message.code = 3002;
                    break;
                case "UserIsBan":
                case 3003:
                    message.code = 3003;
                    break;
                case "TalkIsBan":
                case 5001:
                    message.code = 5001;
                    break;
                case "EnterRoomErr":
                case 5002:
                    message.code = 5002;
                    break;
                case "HalaChatNeedBuy":
                case 10001:
                    message.code = 10001;
                    break;
                case "HalaPriceOutRange":
                case 10002:
                    message.code = 10002;
                    break;
                case "GamePhaseNotMatch":
                case 20001:
                    message.code = 20001;
                    break;
                case "GameNotStarted":
                case 20002:
                    message.code = 20002;
                    break;
                case "InsufficientBalance":
                case 20003:
                    message.code = 20003;
                    break;
                default:
                    if (typeof object.code === "number" && (object.code | 0) === object.code)
                        message.code = object.code;
                }
            if (object.msg != null)
                if (typeof object.msg !== "string" || object.msg.length)
                    message.msg = $String(object.msg);
            if (object.list) {
                if (!$Array.isArray(object.list))
                    throw $TypeError(".pbPoints.FindPointsTxListReply.list: array expected");
                message.list = $Array(object.list.length);
                for (var i = 0; i < object.list.length; ++i) {
                    if (!$util.isObject(object.list[i]))
                        throw $TypeError(".pbPoints.FindPointsTxListReply.list: object expected");
                    message.list[i] = $root.pbPoints.PointsTransactionModel.fromObject(object.list[i], _depth + 1);
                }
            }
            if (object.total != null)
                if (typeof object.total === "object" ? object.total.low || object.total.high : $Number(object.total) !== 0)
                    if ($util.Long)
                        message.total = $util.Long.fromValue(object.total, false);
                    else if (typeof object.total === "string")
                        message.total = $parseInt(object.total, 10);
                    else if (typeof object.total === "number")
                        message.total = object.total;
                    else if (typeof object.total === "object")
                        message.total = new $util.LongBits(object.total.low >>> 0, object.total.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a FindPointsTxListReply message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbPoints.FindPointsTxListReply
         * @static
         * @param {pbPoints.FindPointsTxListReply} message FindPointsTxListReply
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindPointsTxListReply.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var object = {};
            if (options.arrays || options.defaults)
                object.list = [];
            if (options.defaults) {
                object.code = options.enums === $String ? "None" : 0;
                object.msg = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.total = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.total = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.code != null && $Object.hasOwnProperty.call(message, "code"))
                object.code = options.enums === $String ? $root.pbcommon.EnumCode[message.code] === $undefined ? message.code : $root.pbcommon.EnumCode[message.code] : message.code;
            if (message.msg != null && $Object.hasOwnProperty.call(message, "msg"))
                object.msg = message.msg;
            if (message.list && message.list.length) {
                object.list = $Array(message.list.length);
                for (var j = 0; j < message.list.length; ++j)
                    object.list[j] = $root.pbPoints.PointsTransactionModel.toObject(message.list[j], options, _depth + 1);
            }
            if (message.total != null && $Object.hasOwnProperty.call(message, "total"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.total = typeof message.total === "number" ? $BigInt(message.total) : $util.Long.fromBits(message.total.low >>> 0, message.total.high >>> 0, false).toBigInt();
                else if (typeof message.total === "number")
                    object.total = options.longs === $String ? $String(message.total) : message.total;
                else
                    object.total = options.longs === $String ? $util.Long.prototype.toString.call(message.total) : options.longs === $Number ? new $util.LongBits(message.total.low >>> 0, message.total.high >>> 0).toNumber() : message.total;
            return object;
        };

        /**
         * Converts this FindPointsTxListReply to JSON.
         * @function toJSON
         * @memberof pbPoints.FindPointsTxListReply
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindPointsTxListReply.prototype.toJSON = function() {
            return FindPointsTxListReply.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for FindPointsTxListReply
         * @function getTypeUrl
         * @memberof pbPoints.FindPointsTxListReply
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        FindPointsTxListReply.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/pbPoints.FindPointsTxListReply";
        };

        return FindPointsTxListReply;
    })();

    pbPoints.AdjustPointsArgs = (function() {

        /**
         * Properties of an AdjustPointsArgs.
         * @typedef {Object} pbPoints.AdjustPointsArgs.$Properties
         * @property {number|Long|null} [companyId] AdjustPointsArgs companyId
         * @property {number|Long|null} [userId] AdjustPointsArgs userId
         * @property {number|Long|null} [amount] AdjustPointsArgs amount
         * @property {number|null} [type] AdjustPointsArgs type
         * @property {string|null} [bizType] AdjustPointsArgs bizType
         * @property {string|null} [bizId] AdjustPointsArgs bizId
         * @property {string|null} [description] AdjustPointsArgs description
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of an AdjustPointsArgs.
         * @memberof pbPoints
         * @interface IAdjustPointsArgs
         * @augments pbPoints.AdjustPointsArgs.$Properties
         * @deprecated Use pbPoints.AdjustPointsArgs.$Properties instead.
         */

        /**
         * Shape of an AdjustPointsArgs.
         * @typedef {pbPoints.AdjustPointsArgs.$Properties} pbPoints.AdjustPointsArgs.$Shape
         */

        /**
         * Constructs a new AdjustPointsArgs.
         * @memberof pbPoints
         * @classdesc Represents an AdjustPointsArgs.
         * @constructor
         * @param {pbPoints.AdjustPointsArgs.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        var AdjustPointsArgs = function (properties) {
            if (properties)
                for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * AdjustPointsArgs companyId.
         * @member {number|Long} companyId
         * @memberof pbPoints.AdjustPointsArgs
         * @instance
         */
        AdjustPointsArgs.prototype.companyId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * AdjustPointsArgs userId.
         * @member {number|Long} userId
         * @memberof pbPoints.AdjustPointsArgs
         * @instance
         */
        AdjustPointsArgs.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * AdjustPointsArgs amount.
         * @member {number|Long} amount
         * @memberof pbPoints.AdjustPointsArgs
         * @instance
         */
        AdjustPointsArgs.prototype.amount = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * AdjustPointsArgs type.
         * @member {number} type
         * @memberof pbPoints.AdjustPointsArgs
         * @instance
         */
        AdjustPointsArgs.prototype.type = 0;

        /**
         * AdjustPointsArgs bizType.
         * @member {string} bizType
         * @memberof pbPoints.AdjustPointsArgs
         * @instance
         */
        AdjustPointsArgs.prototype.bizType = "";

        /**
         * AdjustPointsArgs bizId.
         * @member {string} bizId
         * @memberof pbPoints.AdjustPointsArgs
         * @instance
         */
        AdjustPointsArgs.prototype.bizId = "";

        /**
         * AdjustPointsArgs description.
         * @member {string} description
         * @memberof pbPoints.AdjustPointsArgs
         * @instance
         */
        AdjustPointsArgs.prototype.description = "";

        /**
         * Creates a new AdjustPointsArgs instance using the specified properties.
         * @function create
         * @memberof pbPoints.AdjustPointsArgs
         * @static
         * @param {pbPoints.AdjustPointsArgs.$Properties=} [properties] Properties to set
         * @returns {pbPoints.AdjustPointsArgs} AdjustPointsArgs instance
         * @type {{
         *   (properties: pbPoints.AdjustPointsArgs.$Shape): pbPoints.AdjustPointsArgs & pbPoints.AdjustPointsArgs.$Shape;
         *   (properties?: pbPoints.AdjustPointsArgs.$Properties): pbPoints.AdjustPointsArgs;
         * }}
         */
        AdjustPointsArgs.create = function(properties) {
            return new AdjustPointsArgs(properties);
        };

        /**
         * Encodes the specified AdjustPointsArgs message. Does not implicitly {@link pbPoints.AdjustPointsArgs.verify|verify} messages.
         * @function encode
         * @memberof pbPoints.AdjustPointsArgs
         * @static
         * @param {pbPoints.AdjustPointsArgs.$Properties} message AdjustPointsArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AdjustPointsArgs.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.companyId != null && $Object.hasOwnProperty.call(message, "companyId") && (typeof message.companyId === "object" ? message.companyId.low || message.companyId.high : message.companyId !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.companyId);
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId") && (typeof message.userId === "object" ? message.userId.low || message.userId.high : message.userId !== 0))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.amount != null && $Object.hasOwnProperty.call(message, "amount") && (typeof message.amount === "object" ? message.amount.low || message.amount.high : message.amount !== 0))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.amount);
            if (message.type != null && $Object.hasOwnProperty.call(message, "type") && message.type !== 0)
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.type);
            if (message.bizType != null && $Object.hasOwnProperty.call(message, "bizType") && message.bizType !== "")
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.bizType);
            if (message.bizId != null && $Object.hasOwnProperty.call(message, "bizId") && message.bizId !== "")
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.bizId);
            if (message.description != null && $Object.hasOwnProperty.call(message, "description") && message.description !== "")
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.description);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (var i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified AdjustPointsArgs message, length delimited. Does not implicitly {@link pbPoints.AdjustPointsArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbPoints.AdjustPointsArgs
         * @static
         * @param {pbPoints.AdjustPointsArgs.$Properties} message AdjustPointsArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AdjustPointsArgs.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes an AdjustPointsArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbPoints.AdjustPointsArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbPoints.AdjustPointsArgs & pbPoints.AdjustPointsArgs.$Shape} AdjustPointsArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AdjustPointsArgs.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.pbPoints.AdjustPointsArgs();
            while (reader.pos < end) {
                var start = reader.pos;
                var tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                var wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.companyId = value;
                        else
                            delete message.companyId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.userId = value;
                        else
                            delete message.userId;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.amount = value;
                        else
                            delete message.amount;
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.type = value;
                        else
                            delete message.type;
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.bizType = value;
                        else
                            delete message.bizType;
                        continue;
                    }
                case 6: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.bizId = value;
                        else
                            delete message.bizId;
                        continue;
                    }
                case 7: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.description = value;
                        else
                            delete message.description;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes an AdjustPointsArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbPoints.AdjustPointsArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbPoints.AdjustPointsArgs & pbPoints.AdjustPointsArgs.$Shape} AdjustPointsArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AdjustPointsArgs.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.size());
        };

        /**
         * Verifies an AdjustPointsArgs message.
         * @function verify
         * @memberof pbPoints.AdjustPointsArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        AdjustPointsArgs.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.companyId != null && $Object.hasOwnProperty.call(message, "companyId"))
                if (!$util.isInteger(message.companyId) && !(message.companyId && $util.isInteger(message.companyId.low) && $util.isInteger(message.companyId.high)))
                    return "companyId: integer|Long expected";
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.amount != null && $Object.hasOwnProperty.call(message, "amount"))
                if (!$util.isInteger(message.amount) && !(message.amount && $util.isInteger(message.amount.low) && $util.isInteger(message.amount.high)))
                    return "amount: integer|Long expected";
            if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                if (!$util.isInteger(message.type))
                    return "type: integer expected";
            if (message.bizType != null && $Object.hasOwnProperty.call(message, "bizType"))
                if (!$util.isString(message.bizType))
                    return "bizType: string expected";
            if (message.bizId != null && $Object.hasOwnProperty.call(message, "bizId"))
                if (!$util.isString(message.bizId))
                    return "bizId: string expected";
            if (message.description != null && $Object.hasOwnProperty.call(message, "description"))
                if (!$util.isString(message.description))
                    return "description: string expected";
            return null;
        };

        /**
         * Creates an AdjustPointsArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbPoints.AdjustPointsArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbPoints.AdjustPointsArgs} AdjustPointsArgs
         */
        AdjustPointsArgs.fromObject = function (object, _depth) {
            if (object instanceof $root.pbPoints.AdjustPointsArgs)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".pbPoints.AdjustPointsArgs: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var message = new $root.pbPoints.AdjustPointsArgs();
            if (object.companyId != null)
                if (typeof object.companyId === "object" ? object.companyId.low || object.companyId.high : $Number(object.companyId) !== 0)
                    if ($util.Long)
                        message.companyId = $util.Long.fromValue(object.companyId, false);
                    else if (typeof object.companyId === "string")
                        message.companyId = $parseInt(object.companyId, 10);
                    else if (typeof object.companyId === "number")
                        message.companyId = object.companyId;
                    else if (typeof object.companyId === "object")
                        message.companyId = new $util.LongBits(object.companyId.low >>> 0, object.companyId.high >>> 0).toNumber();
            if (object.userId != null)
                if (typeof object.userId === "object" ? object.userId.low || object.userId.high : $Number(object.userId) !== 0)
                    if ($util.Long)
                        message.userId = $util.Long.fromValue(object.userId, false);
                    else if (typeof object.userId === "string")
                        message.userId = $parseInt(object.userId, 10);
                    else if (typeof object.userId === "number")
                        message.userId = object.userId;
                    else if (typeof object.userId === "object")
                        message.userId = new $util.LongBits(object.userId.low >>> 0, object.userId.high >>> 0).toNumber();
            if (object.amount != null)
                if (typeof object.amount === "object" ? object.amount.low || object.amount.high : $Number(object.amount) !== 0)
                    if ($util.Long)
                        message.amount = $util.Long.fromValue(object.amount, false);
                    else if (typeof object.amount === "string")
                        message.amount = $parseInt(object.amount, 10);
                    else if (typeof object.amount === "number")
                        message.amount = object.amount;
                    else if (typeof object.amount === "object")
                        message.amount = new $util.LongBits(object.amount.low >>> 0, object.amount.high >>> 0).toNumber();
            if (object.type != null)
                if ($Number(object.type) !== 0)
                    message.type = object.type | 0;
            if (object.bizType != null)
                if (typeof object.bizType !== "string" || object.bizType.length)
                    message.bizType = $String(object.bizType);
            if (object.bizId != null)
                if (typeof object.bizId !== "string" || object.bizId.length)
                    message.bizId = $String(object.bizId);
            if (object.description != null)
                if (typeof object.description !== "string" || object.description.length)
                    message.description = $String(object.description);
            return message;
        };

        /**
         * Creates a plain object from an AdjustPointsArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbPoints.AdjustPointsArgs
         * @static
         * @param {pbPoints.AdjustPointsArgs} message AdjustPointsArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        AdjustPointsArgs.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.companyId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.companyId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.userId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.userId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.amount = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.amount = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.type = 0;
                object.bizType = "";
                object.bizId = "";
                object.description = "";
            }
            if (message.companyId != null && $Object.hasOwnProperty.call(message, "companyId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.companyId = typeof message.companyId === "number" ? $BigInt(message.companyId) : $util.Long.fromBits(message.companyId.low >>> 0, message.companyId.high >>> 0, false).toBigInt();
                else if (typeof message.companyId === "number")
                    object.companyId = options.longs === $String ? $String(message.companyId) : message.companyId;
                else
                    object.companyId = options.longs === $String ? $util.Long.prototype.toString.call(message.companyId) : options.longs === $Number ? new $util.LongBits(message.companyId.low >>> 0, message.companyId.high >>> 0).toNumber() : message.companyId;
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.userId = typeof message.userId === "number" ? $BigInt(message.userId) : $util.Long.fromBits(message.userId.low >>> 0, message.userId.high >>> 0, false).toBigInt();
                else if (typeof message.userId === "number")
                    object.userId = options.longs === $String ? $String(message.userId) : message.userId;
                else
                    object.userId = options.longs === $String ? $util.Long.prototype.toString.call(message.userId) : options.longs === $Number ? new $util.LongBits(message.userId.low >>> 0, message.userId.high >>> 0).toNumber() : message.userId;
            if (message.amount != null && $Object.hasOwnProperty.call(message, "amount"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.amount = typeof message.amount === "number" ? $BigInt(message.amount) : $util.Long.fromBits(message.amount.low >>> 0, message.amount.high >>> 0, false).toBigInt();
                else if (typeof message.amount === "number")
                    object.amount = options.longs === $String ? $String(message.amount) : message.amount;
                else
                    object.amount = options.longs === $String ? $util.Long.prototype.toString.call(message.amount) : options.longs === $Number ? new $util.LongBits(message.amount.low >>> 0, message.amount.high >>> 0).toNumber() : message.amount;
            if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                object.type = message.type;
            if (message.bizType != null && $Object.hasOwnProperty.call(message, "bizType"))
                object.bizType = message.bizType;
            if (message.bizId != null && $Object.hasOwnProperty.call(message, "bizId"))
                object.bizId = message.bizId;
            if (message.description != null && $Object.hasOwnProperty.call(message, "description"))
                object.description = message.description;
            return object;
        };

        /**
         * Converts this AdjustPointsArgs to JSON.
         * @function toJSON
         * @memberof pbPoints.AdjustPointsArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        AdjustPointsArgs.prototype.toJSON = function() {
            return AdjustPointsArgs.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for AdjustPointsArgs
         * @function getTypeUrl
         * @memberof pbPoints.AdjustPointsArgs
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        AdjustPointsArgs.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/pbPoints.AdjustPointsArgs";
        };

        return AdjustPointsArgs;
    })();

    pbPoints.PointsService = (function() {

        /**
         * Constructs a new PointsService service.
         * @memberof pbPoints
         * @classdesc Represents a PointsService
         * @extends $protobuf.rpc.Service
         * @constructor
         * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
         * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
         * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
         */
        var PointsService = function(rpcImpl, requestDelimited, responseDelimited) {
            $protobuf.rpc.Service.call(this, rpcImpl, requestDelimited, responseDelimited);
        };

        $Object.defineProperty(PointsService.prototype = $Object.create($protobuf.rpc.Service.prototype), "constructor", { value: PointsService, writable: true, enumerable: false, configurable: true });

        /**
         * Creates new PointsService service using the specified rpc implementation.
         * @function create
         * @memberof pbPoints.PointsService
         * @static
         * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
         * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
         * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
         * @returns {PointsService} RPC service. Useful where requests and/or responses are streamed.
         */
        PointsService.create = function(rpcImpl, requestDelimited, responseDelimited) {
            return new this(rpcImpl, requestDelimited, responseDelimited);
        };

        /**
         * Callback as used by {@link pbPoints.PointsService#getPointsAccount}.
         * @memberof pbPoints.PointsService
         * @typedef GetPointsAccountCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbPoints.PointsAccountReply} [response] PointsAccountReply
         */

        /**
         * Calls GetPointsAccount.
         * @memberof pbPoints.PointsService
         * @typedef GetPointsAccount
         * @type {{
         *   (request: pbPoints.IGetPointsAccountArgs, callback: pbPoints.PointsService.GetPointsAccountCallback): void;
         *   (request: pbPoints.IGetPointsAccountArgs): Promise<pbPoints.PointsAccountReply>;
         *   readonly name: "GetPointsAccount";
         *   readonly path: "/pbPoints.PointsService/GetPointsAccount";
         *   readonly requestType: "GetPointsAccountArgs";
         *   readonly responseType: "PointsAccountReply";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetPointsAccount.
         * @name pbPoints.PointsService#getPointsAccount
         * @type {pbPoints.PointsService.GetPointsAccount}
         */
        $Object.defineProperties(PointsService.prototype.getPointsAccount = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, PointsService.prototype.getPointsAccount, $root.pbPoints.GetPointsAccountArgs, $root.pbPoints.PointsAccountReply, request, callback);
        }, {
            name: { value: "GetPointsAccount" },
            path: { value: "/pbPoints.PointsService/GetPointsAccount" },
            requestType: { value: "GetPointsAccountArgs" },
            responseType: { value: "PointsAccountReply" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link pbPoints.PointsService#findPointsTransactionList}.
         * @memberof pbPoints.PointsService
         * @typedef FindPointsTransactionListCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbPoints.FindPointsTxListReply} [response] FindPointsTxListReply
         */

        /**
         * Calls FindPointsTransactionList.
         * @memberof pbPoints.PointsService
         * @typedef FindPointsTransactionList
         * @type {{
         *   (request: pbPoints.IFindPointsTxListArgs, callback: pbPoints.PointsService.FindPointsTransactionListCallback): void;
         *   (request: pbPoints.IFindPointsTxListArgs): Promise<pbPoints.FindPointsTxListReply>;
         *   readonly name: "FindPointsTransactionList";
         *   readonly path: "/pbPoints.PointsService/FindPointsTransactionList";
         *   readonly requestType: "FindPointsTxListArgs";
         *   readonly responseType: "FindPointsTxListReply";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls FindPointsTransactionList.
         * @name pbPoints.PointsService#findPointsTransactionList
         * @type {pbPoints.PointsService.FindPointsTransactionList}
         */
        $Object.defineProperties(PointsService.prototype.findPointsTransactionList = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, PointsService.prototype.findPointsTransactionList, $root.pbPoints.FindPointsTxListArgs, $root.pbPoints.FindPointsTxListReply, request, callback);
        }, {
            name: { value: "FindPointsTransactionList" },
            path: { value: "/pbPoints.PointsService/FindPointsTransactionList" },
            requestType: { value: "FindPointsTxListArgs" },
            responseType: { value: "FindPointsTxListReply" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link pbPoints.PointsService#adjustPoints}.
         * @memberof pbPoints.PointsService
         * @typedef AdjustPointsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbPoints.PointsAccountReply} [response] PointsAccountReply
         */

        /**
         * Calls AdjustPoints.
         * @memberof pbPoints.PointsService
         * @typedef AdjustPoints
         * @type {{
         *   (request: pbPoints.IAdjustPointsArgs, callback: pbPoints.PointsService.AdjustPointsCallback): void;
         *   (request: pbPoints.IAdjustPointsArgs): Promise<pbPoints.PointsAccountReply>;
         *   readonly name: "AdjustPoints";
         *   readonly path: "/pbPoints.PointsService/AdjustPoints";
         *   readonly requestType: "AdjustPointsArgs";
         *   readonly responseType: "PointsAccountReply";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls AdjustPoints.
         * @name pbPoints.PointsService#adjustPoints
         * @type {pbPoints.PointsService.AdjustPoints}
         */
        $Object.defineProperties(PointsService.prototype.adjustPoints = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, PointsService.prototype.adjustPoints, $root.pbPoints.AdjustPointsArgs, $root.pbPoints.PointsAccountReply, request, callback);
        }, {
            name: { value: "AdjustPoints" },
            path: { value: "/pbPoints.PointsService/AdjustPoints" },
            requestType: { value: "AdjustPointsArgs" },
            responseType: { value: "PointsAccountReply" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        return PointsService;
    })();

    return pbPoints;
})();

module.exports = $root;
