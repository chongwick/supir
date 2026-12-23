SEQ_FUNCTIONS = %w[Array Float Integer String caller format printf rand sprintf srand].freeze
SEQ_DENIED = %w[
    ARGF Binding Dir ENV Etc Fiddle File FileTest FileUtils Gem IO Kernel ObjectSpace Open3 PTY Pathname
    Process RbConfig RubyVM Signal Socket Tempfile TracePoint
].freeze
SEQ_EVALUATORS = %w[class_eval class_exec eval instance_eval instance_exec module_eval module_exec].freeze
SEQ_PUBLIC = %w[
    class dup equal? freeze frozen? inspect instance_variable_defined? instance_variables is_a? itself methods
    nil? object_id respond_to? tap to_s
].freeze
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
SEQ_METHOD = Kernel.instance_method(:method)
SEQ_ALIASES = {
    "getMessage" => "message", "toString" => "to_s", "__toString" => "to_s", "forEach" => "each",
    "indexOf" => "index", "lastIndexOf" => "rindex", "toUpperCase" => "upcase", "toLowerCase" => "downcase",
    "charAt" => "slice", "charCodeAt" => "getbyte", "includes" => "include?", "has" => "include?",
    "hasOwnProperty" => "key?", "some" => "any?", "every" => "all?", "findIndex" => "index",
    "trim" => "strip", "test" => "match?", "exec" => "match", "startsWith" => "start_with?",
    "endsWith" => "end_with?", "substring" => "slice", "replaceAll" => "gsub", "add" => "push",
    "get" => "fetch", "set" => "store", "toFixed" => "round", "valueOf" => "itself", "flatMap" => "flat_map",
    "__invoke" => "call", "ceil" => "ceil", "random" => "rand"
}.freeze
SEQ_BLOCK_METHODS = %w[each any? all? index rindex flat_map map filter find reduce sort select sort_by].freeze
def __const(name)
    path = name.to_s.delete_prefix("\\").gsub("\\", "::")
    path.split("::").any? { |part| SEQ_DENIED.include?(part) } ? nil : Object.const_get(path)
rescue NameError, LoadError
    nil
end
def __klass(object)
    Module === object ? object : object.class
end
def __reach(object, name)
    return nil if SEQ_EVALUATORS.include?(name) || !object.respond_to?(name)
    found = SEQ_METHOD.bind_call(object, name)
    return found if SEQ_PUBLIC.include?(name)
    return nil if [Kernel, BasicObject, Object].include?(found.owner)
    Kernel.method_defined?(name) && !__own?(found.source_location) ? nil : found
rescue TypeError, NameError
    nil
end
def __own?(place)
    !place.nil? && (place[0] == __FILE__ || place[0].start_with?("(eval"))
end
def __apply(found, args, named, block)
    if found.arity >= 0 && args.size != found.arity && named.empty?
        args = args.first(found.arity) + [nil] * [found.arity - args.size, 0].max
    end
    if block || __own?(found.source_location) || found.name == :new || Proc === found.receiver || Method === found.receiver
        return found.call(*args, **named, &block)
    end
    begin
        found.call(*args, **named)
    rescue *SEQ_TOLERATED
        return nil if args.empty? || !args.last.nil?
        args = args.reverse.drop_while(&:nil?).reverse
        retry
    end
end
def __clean(name)
    clean = name.to_s.scrub("_").tr("^A-Za-z0-9_", "_")
    clean.empty? || clean.match?(/\A[0-9]/) ? "_#{clean}" : clean
end
def __prop(object, name)
    case object
    when nil then return nil
    when Hash
        return object[name] if object.key?(name)
        return object[name.to_sym] if String === name && object.key?(name.to_sym)
    when Array
        return object[name] if Integer === name
        return object[name.to_i] if String === name && name.match?(/\A[0-9]{1,9}\z/)
    when Module
        return __const("#{object}::#{name}") if String === name && name.match?(/\A[A-Z]\w*\z/) && object.const_defined?(name)
    end
    ivar = :"@#{__clean(name)}"
    return object.instance_variable_get(ivar) if object.instance_variable_defined?(ivar)
    found = __reach(object, name.to_s)
    return found if found.nil?
    found.arity.between?(-1, 0) ? __apply(found, [], {}, nil) : found
end
def __prop_set(object, name, value)
    if Hash === object || (Array === object && Integer === name)
        object[name] = value
    elsif object.respond_to?("#{name}=")
        object.public_send("#{name}=", value)
    elsif !object.frozen?
        object.instance_variable_set(:"@#{__clean(name)}", value)
    end
    value
end
def __static(object, name)
    owner = __klass(object)
    field = :"@@#{__clean(name)}"
    owner.class_variable_defined?(field) ? owner.class_variable_get(field) : __prop(owner, name)
end
def __static_set(object, name, value)
    __klass(object).class_variable_set(:"@@#{__clean(name)}", value)
end
def __const_name(name)
    clean = __clean(name)
    clean.start_with?("_") || %w[BEGIN END].include?(clean) ? "C#{clean}" : clean[0].upcase + clean[1..]
end
def __constant(object, name)
    owner = __klass(object)
    name = __const_name(name)
    owner.const_defined?(name) ? owner.const_get(name) : nil
end
def __constant_set(object, name, value)
    owner = __klass(object)
    name = __const_name(name)
    return value if owner == Object
    owner.send(:remove_const, name) if owner.const_defined?(name, false)
    owner.const_set(name, value)
end
def __foreign(name, *args, **named, &block)
    if SEQ_FUNCTIONS.include?(name)
        begin
            __send__(name, *args, **named)
        rescue *SEQ_TOLERATED
            nil
        end
    elsif !name.start_with?("__") && (Object.private_method_defined?(name, false) || Object.method_defined?(name, false))
        __send__(name, *args, **named, &block)
    end
end
def __invoke(value, ...)
    value.respond_to?(:call) ? value.call(...) : nil
end
def __foreign_send(object, name, *args, **named, &block)
    found = __reach(object, name)
    if found.nil? && SEQ_ALIASES.key?(name)
        name = SEQ_ALIASES[name]
        found = __reach(object, name)
    end
    if block.nil? && (Proc === args.last || Method === args.last) && SEQ_BLOCK_METHODS.include?(name)
        block = args.pop.to_proc
    end
    return __apply(found, args, named, block) if found
    return __foreign_send(args[0], name, *args.drop(1)) if Math == object && Numeric === args[0]
    __invoke(__prop(object, name), *args, **named, &block)
end
def __foreign_static(cls, name, ...)
    found = __const(cls)
    found.nil? ? nil : __foreign_send(found, name, ...)
end
def __foreign_new(cls, *args, **named, &block)
    cls = __const(cls) if String === cls
    if Class === cls && cls.respond_to?(:new)
        return cls.new(*args, **named, &block) if __own?(cls.instance_method(:initialize).source_location)
        return args if cls == Array && args.size > 1
        args = args.first(1) if cls <= Exception
        if block.nil? && [Proc, Fiber, Enumerator].include?(cls) && (Proc === args.last || Method === args.last)
            block = args.pop.to_proc
        end
        begin
            return cls.new(*args, **named, &block)
        rescue *SEQ_TOLERATED
            return Object.new
        end
    end
    __invoke(cls, *args, **named, &block)
    Object.new
end
def ok__1(*)
    return 0
end
v4 = ok__1()
puts(v4)
v6 = method(:ok__1).call()
puts(v6)
class Ok__8
    attr_accessor :ok_
    @@ok_ = nil
    Ok_ = nil
    def initialize(*)
    end
    def ok?(v11 = 1, *)
        return v11
    end
    def self.ok?(v15 = 1, *)
        return v15
    end
end
v17 = Ok__8.new()
v20 = __prop_set(v17, "ok?", 1)
v21 = __prop(v17, "ok?")
v23 = __prop_set(Ok__8, "ok?", 1)
v24 = __prop(Ok__8, "ok?")
v18 = self
v26 = (@ok_ = 1)
v27 = @ok_
v30 = __static_set(v17, "ok?", 1)
v31 = __static(v17, "ok?")
v33 = __static_set(Ok__8, "ok?", 1)
v34 = __static(Ok__8, "ok?")
v28 = self
v36 = __static_set(v28, "ok?", 1)
v37 = __static(v28, "ok?")
v40 = __constant_set(v17, "ok?", 1)
v41 = __constant(v17, "ok?")
v43 = __constant_set(Ok__8, "ok?", 1)
v44 = Ok__8::Ok_
v38 = self
v46 = __constant_set(v38, "ok?", 1)
v47 = __constant(v38, "ok?")
v51 = v17.ok?()
v52 = Ok__8.ok?()
v53 = __foreign_static("ok?", "ok?")
v54 = __foreign_new("ok?")
v55 = __foreign("ok?")
v56 = v17.ok?(1)
v57 = Ok__8.ok?(1)
v58 = __foreign_static("ok?", "ok?", 1)
v59 = __foreign_new("ok?", 1)
v60 = __foreign("ok?", "ok?": 1)
v61 = v17.ok?(1, 2)
v62 = Ok__8.ok?(1, 2)
v63 = __foreign_static("ok?", "ok?", 1, 2)
v64 = __foreign_new("ok?", 1, 2)
v65 = __foreign("ok?", "ok?": 2)
v66 = __const("ok?")
v67 = __const("ok?")
v68 = nil
def x__69(*)
    return 1
end
v72 = x__69()
puts(v72)
v74 = method(:x__69).call()
puts(v74)
class X__76
    attr_accessor :x_
    @@x_ = nil
    X_ = nil
    def initialize(*)
    end
    def x=(v79 = 1, *)
        return v79
    end
    def self.x=(v83 = 1, *)
        return v83
    end
end
v85 = X__76.new()
v88 = __prop_set(v85, "x=", 1)
v89 = __prop(v85, "x=")
v91 = __prop_set(X__76, "x=", 1)
v92 = __prop(X__76, "x=")
v86 = self
v94 = (@x_ = 1)
v95 = @x_
v98 = __static_set(v85, "x=", 1)
v99 = __static(v85, "x=")
v101 = __static_set(X__76, "x=", 1)
v102 = __static(X__76, "x=")
v96 = self
v104 = __static_set(v96, "x=", 1)
v105 = __static(v96, "x=")
v108 = __constant_set(v85, "x=", 1)
v109 = __constant(v85, "x=")
v111 = __constant_set(X__76, "x=", 1)
v112 = X__76::X_
v106 = self
v114 = __constant_set(v106, "x=", 1)
v115 = __constant(v106, "x=")
v119 = __foreign_send(v85, "x=")
v120 = X__76.public_send(:x=)
v121 = __foreign_static("x=", "x=")
v122 = __foreign_new("x=")
v123 = __foreign("x=")
v124 = __foreign_send(v85, "x=", 1)
v125 = X__76.public_send(:x=, 1)
v126 = __foreign_static("x=", "x=", 1)
v127 = __foreign_new("x=", 1)
v128 = __foreign("x=", "x=": 1)
v129 = __foreign_send(v85, "x=", 1, 2)
v130 = X__76.public_send(:x=, 1, 2)
v131 = __foreign_static("x=", "x=", 1, 2)
v132 = __foreign_new("x=", 1, 2)
v133 = __foreign("x=", "x=": 2)
v134 = __const("x=")
v135 = __const("x=")
v136 = nil
def end_137(*)
    return 2
end
v140 = end_137()
puts(v140)
v142 = method(:end_137).call()
puts(v142)
class CEnd_144
    attr_accessor :end
    @@end = nil
    CEnd = nil
    def initialize(*)
    end
    def end(v147 = 1, *)
        return v147
    end
    def self.end(v151 = 1, *)
        return v151
    end
end
v153 = CEnd_144.new()
v156 = __prop_set(v153, "end", 1)
v157 = __prop(v153, "end")
v159 = __prop_set(CEnd_144, "end", 1)
v160 = __prop(CEnd_144, "end")
v154 = self
v162 = (@end = 1)
v163 = @end
v166 = __static_set(v153, "end", 1)
v167 = __static(v153, "end")
v169 = __static_set(CEnd_144, "end", 1)
v170 = __static(CEnd_144, "end")
v164 = self
v172 = __static_set(v164, "end", 1)
v173 = __static(v164, "end")
v176 = __constant_set(v153, "end", 1)
v177 = __constant(v153, "end")
v179 = __constant_set(CEnd_144, "end", 1)
v180 = CEnd_144::CEnd
v174 = self
v182 = __constant_set(v174, "end", 1)
v183 = __constant(v174, "end")
v187 = v153.end()
v188 = CEnd_144.end()
v189 = __foreign_static("end", "end")
v190 = __foreign_new("end")
v191 = __foreign("end")
v192 = v153.end(1)
v193 = CEnd_144.end(1)
v194 = __foreign_static("end", "end", 1)
v195 = __foreign_new("end", 1)
v196 = __foreign("end", end: 1)
v197 = v153.end(1, 2)
v198 = CEnd_144.end(1, 2)
v199 = __foreign_static("end", "end", 1, 2)
v200 = __foreign_new("end", 1, 2)
v201 = __foreign("end", end: 2)
v202 = __const("end")
v203 = __const("end")
v204 = nil
def a_b_205(*)
    return 3
end
v208 = a_b_205()
puts(v208)
v210 = method(:a_b_205).call()
puts(v210)
class A_b_212
    attr_accessor :a_b
    @@a_b = nil
    A_b = nil
    def initialize(*)
    end
    def a_b(v215 = 1, *)
        return v215
    end
    def self.a_b(v219 = 1, *)
        return v219
    end
end
v221 = A_b_212.new()
v224 = __prop_set(v221, "a$b", 1)
v225 = __prop(v221, "a$b")
v227 = __prop_set(A_b_212, "a$b", 1)
v228 = __prop(A_b_212, "a$b")
v222 = self
v230 = (@a_b = 1)
v231 = @a_b
v234 = __static_set(v221, "a$b", 1)
v235 = __static(v221, "a$b")
v237 = __static_set(A_b_212, "a$b", 1)
v238 = __static(A_b_212, "a$b")
v232 = self
v240 = __static_set(v232, "a$b", 1)
v241 = __static(v232, "a$b")
v244 = __constant_set(v221, "a$b", 1)
v245 = __constant(v221, "a$b")
v247 = __constant_set(A_b_212, "a$b", 1)
v248 = A_b_212::A_b
v242 = self
v250 = __constant_set(v242, "a$b", 1)
v251 = __constant(v242, "a$b")
v255 = v221.a_b()
v256 = A_b_212.a_b()
v257 = __foreign_static("a$b", "a$b")
v258 = __foreign_new("a$b")
v259 = __foreign("a$b")
v260 = v221.a_b(1)
v261 = A_b_212.a_b(1)
v262 = __foreign_static("a$b", "a$b", 1)
v263 = __foreign_new("a$b", 1)
v264 = __foreign("a$b", "a$b": 1)
v265 = v221.a_b(1, 2)
v266 = A_b_212.a_b(1, 2)
v267 = __foreign_static("a$b", "a$b", 1, 2)
v268 = __foreign_new("a$b", 1, 2)
v269 = __foreign("a$b", "a$b": 2)
v270 = __const("a$b")
v271 = __const("a$b")
v272 = nil
def foo_bar_273(*)
    return 4
end
v276 = foo_bar_273()
puts(v276)
v278 = method(:foo_bar_273).call()
puts(v278)
class Foo_bar_280
    attr_accessor :Foo_bar
    @@Foo_bar = nil
    Foo_bar = nil
    def initialize(*)
    end
    def Foo_bar(v283 = 1, *)
        return v283
    end
    def self.Foo_bar(v287 = 1, *)
        return v287
    end
end
v289 = Foo_bar_280.new()
v292 = __prop_set(v289, "Foo\\bar", 1)
v293 = __prop(v289, "Foo\\bar")
v295 = __prop_set(Foo_bar_280, "Foo\\bar", 1)
v296 = __prop(Foo_bar_280, "Foo\\bar")
v290 = self
v298 = (@Foo_bar = 1)
v299 = @Foo_bar
v302 = __static_set(v289, "Foo\\bar", 1)
v303 = __static(v289, "Foo\\bar")
v305 = __static_set(Foo_bar_280, "Foo\\bar", 1)
v306 = __static(Foo_bar_280, "Foo\\bar")
v300 = self
v308 = __static_set(v300, "Foo\\bar", 1)
v309 = __static(v300, "Foo\\bar")
v312 = __constant_set(v289, "Foo\\bar", 1)
v313 = __constant(v289, "Foo\\bar")
v315 = __constant_set(Foo_bar_280, "Foo\\bar", 1)
v316 = Foo_bar_280::Foo_bar
v310 = self
v318 = __constant_set(v310, "Foo\\bar", 1)
v319 = __constant(v310, "Foo\\bar")
v323 = v289.Foo_bar()
v324 = Foo_bar_280.Foo_bar()
v325 = __foreign_static("Foo\\bar", "Foo\\bar")
v326 = __foreign_new("Foo\\bar")
v327 = __foreign("Foo\\bar")
v328 = v289.Foo_bar(1)
v329 = Foo_bar_280.Foo_bar(1)
v330 = __foreign_static("Foo\\bar", "Foo\\bar", 1)
v331 = __foreign_new("Foo\\bar", 1)
v332 = __foreign("Foo\\bar", "Foo\\bar": 1)
v333 = v289.Foo_bar(1, 2)
v334 = Foo_bar_280.Foo_bar(1, 2)
v335 = __foreign_static("Foo\\bar", "Foo\\bar", 1, 2)
v336 = __foreign_new("Foo\\bar", 1, 2)
v337 = __foreign("Foo\\bar", "Foo\\bar": 2)
v338 = __const("Foo\\bar")
v339 = __const("Foo\\bar")
v340 = nil
def _3d_341(*)
    return 5
end
v344 = _3d_341()
puts(v344)
v346 = method(:_3d_341).call()
puts(v346)
class C_3d_348
    attr_accessor :_3d
    @@_3d = nil
    C_3d = nil
    def initialize(*)
    end
    def _3d(v351 = 1, *)
        return v351
    end
    def self._3d(v355 = 1, *)
        return v355
    end
end
v357 = C_3d_348.new()
v360 = __prop_set(v357, "3d", 1)
v361 = __prop(v357, "3d")
v363 = __prop_set(C_3d_348, "3d", 1)
v364 = __prop(C_3d_348, "3d")
v358 = self
v366 = (@_3d = 1)
v367 = @_3d
v370 = __static_set(v357, "3d", 1)
v371 = __static(v357, "3d")
v373 = __static_set(C_3d_348, "3d", 1)
v374 = __static(C_3d_348, "3d")
v368 = self
v376 = __static_set(v368, "3d", 1)
v377 = __static(v368, "3d")
v380 = __constant_set(v357, "3d", 1)
v381 = __constant(v357, "3d")
v383 = __constant_set(C_3d_348, "3d", 1)
v384 = C_3d_348::C_3d
v378 = self
v386 = __constant_set(v378, "3d", 1)
v387 = __constant(v378, "3d")
v391 = v357._3d()
v392 = C_3d_348._3d()
v393 = __foreign_static("3d", "3d")
v394 = __foreign_new("3d")
v395 = __foreign("3d")
v396 = v357._3d(1)
v397 = C_3d_348._3d(1)
v398 = __foreign_static("3d", "3d", 1)
v399 = __foreign_new("3d", 1)
v400 = __foreign("3d", "3d": 1)
v401 = v357._3d(1, 2)
v402 = C_3d_348._3d(1, 2)
v403 = __foreign_static("3d", "3d", 1, 2)
v404 = __foreign_new("3d", 1, 2)
v405 = __foreign("3d", "3d": 2)
v406 = __const("3d")
v407 = __const("3d")
v408 = nil
def __409(*)
    return 6
end
v412 = __409()
puts(v412)
v414 = method(:__409).call()
puts(v414)
class C__416
    attr_accessor :_
    @@_ = nil
    C_ = nil
    def initialize(*)
    end
    def _(v419 = 1, *)
        return v419
    end
    def self._(v423 = 1, *)
        return v423
    end
end
v425 = C__416.new()
v428 = __prop_set(v425, "\u{e9}", 1)
v429 = __prop(v425, "\u{e9}")
v431 = __prop_set(C__416, "\u{e9}", 1)
v432 = __prop(C__416, "\u{e9}")
v426 = self
v434 = (@_ = 1)
v435 = @_
v438 = __static_set(v425, "\u{e9}", 1)
v439 = __static(v425, "\u{e9}")
v441 = __static_set(C__416, "\u{e9}", 1)
v442 = __static(C__416, "\u{e9}")
v436 = self
v444 = __static_set(v436, "\u{e9}", 1)
v445 = __static(v436, "\u{e9}")
v448 = __constant_set(v425, "\u{e9}", 1)
v449 = __constant(v425, "\u{e9}")
v451 = __constant_set(C__416, "\u{e9}", 1)
v452 = C__416::C_
v446 = self
v454 = __constant_set(v446, "\u{e9}", 1)
v455 = __constant(v446, "\u{e9}")
v459 = v425._()
v460 = C__416._()
v461 = __foreign_static("\u{e9}", "\u{e9}")
v462 = __foreign_new("\u{e9}")
v463 = __foreign("\u{e9}")
v464 = v425._(1)
v465 = C__416._(1)
v466 = __foreign_static("\u{e9}", "\u{e9}", 1)
v467 = __foreign_new("\u{e9}", 1)
v468 = __foreign("\u{e9}", "\u{e9}": 1)
v469 = v425._(1, 2)
v470 = C__416._(1, 2)
v471 = __foreign_static("\u{e9}", "\u{e9}", 1, 2)
v472 = __foreign_new("\u{e9}", 1, 2)
v473 = __foreign("\u{e9}", "\u{e9}": 2)
v474 = __const("\u{e9}")
v475 = __const("\u{e9}")
v476 = nil
def cap_477(*)
    return 7
end
v480 = cap_477()
puts(v480)
v482 = method(:cap_477).call()
puts(v482)
class Cap_484
    attr_accessor :Cap
    @@Cap = nil
    Cap = nil
    def initialize(*)
    end
    def Cap(v487 = 1, *)
        return v487
    end
    def self.Cap(v491 = 1, *)
        return v491
    end
end
v493 = Cap_484.new()
v496 = __prop_set(v493, "Cap", 1)
v497 = __prop(v493, "Cap")
v499 = __prop_set(Cap_484, "Cap", 1)
v500 = __prop(Cap_484, "Cap")
v494 = self
v502 = (@Cap = 1)
v503 = @Cap
v506 = __static_set(v493, "Cap", 1)
v507 = __static(v493, "Cap")
v509 = __static_set(Cap_484, "Cap", 1)
v510 = __static(Cap_484, "Cap")
v504 = self
v512 = __static_set(v504, "Cap", 1)
v513 = __static(v504, "Cap")
v516 = __constant_set(v493, "Cap", 1)
v517 = __constant(v493, "Cap")
v519 = __constant_set(Cap_484, "Cap", 1)
v520 = Cap_484::Cap
v514 = self
v522 = __constant_set(v514, "Cap", 1)
v523 = __constant(v514, "Cap")
v527 = v493.Cap()
v528 = Cap_484.Cap()
v529 = __foreign_static("Cap", "Cap")
v530 = __foreign_new("Cap")
v531 = __foreign("Cap")
v532 = v493.Cap(1)
v533 = Cap_484.Cap(1)
v534 = __foreign_static("Cap", "Cap", 1)
v535 = __foreign_new("Cap", 1)
v536 = __foreign("Cap", Cap: 1)
v537 = v493.Cap(1, 2)
v538 = Cap_484.Cap(1, 2)
v539 = __foreign_static("Cap", "Cap", 1, 2)
v540 = __foreign_new("Cap", 1, 2)
v541 = __foreign("Cap", Cap: 2)
v542 = __const("Cap")
v543 = __const("Cap")
v544 = nil
def self_545(*)
    return 8
end
v548 = self_545()
puts(v548)
v550 = method(:self_545).call()
puts(v550)
class CSelf_552
    attr_accessor :self
    @@self = nil
    CSelf = nil
    def initialize(*)
    end
    def self(v555 = 1, *)
        return v555
    end
    def self.self(v559 = 1, *)
        return v559
    end
end
v561 = CSelf_552.new()
v564 = __prop_set(v561, "self", 1)
v565 = __prop(v561, "self")
v567 = __prop_set(CSelf_552, "self", 1)
v568 = __prop(CSelf_552, "self")
v562 = self
v570 = (@self = 1)
v571 = @self
v574 = __static_set(v561, "self", 1)
v575 = __static(v561, "self")
v577 = __static_set(CSelf_552, "self", 1)
v578 = __static(CSelf_552, "self")
v572 = self
v580 = __static_set(v572, "self", 1)
v581 = __static(v572, "self")
v584 = __constant_set(v561, "self", 1)
v585 = __constant(v561, "self")
v587 = __constant_set(CSelf_552, "self", 1)
v588 = CSelf_552::CSelf
v582 = self
v590 = __constant_set(v582, "self", 1)
v591 = __constant(v582, "self")
v595 = v561.self()
v596 = CSelf_552.self()
v597 = __klass(self).self()
v598 = __foreign_new("self")
v599 = __foreign("self")
v600 = v561.self(1)
v601 = CSelf_552.self(1)
v602 = __klass(self).self(1)
v603 = __foreign_new("self", 1)
v604 = __foreign("self", self: 1)
v605 = v561.self(1, 2)
v606 = CSelf_552.self(1, 2)
v607 = __klass(self).self(1, 2)
v608 = __foreign_new("self", 1, 2)
v609 = __foreign("self", self: 2)
v610 = __klass(self)
v611 = __klass(self)
v612 = nil
def p_613(*)
    return 9
end
v616 = p_613()
puts(v616)
v618 = method(:p_613).call()
puts(v618)
class P_620
    attr_accessor :p
    @@p = nil
    P = nil
    def initialize(*)
    end
    def p(v623 = 1, *)
        return v623
    end
    def self.p(v627 = 1, *)
        return v627
    end
end
v629 = P_620.new()
v632 = __prop_set(v629, "p", 1)
v633 = __prop(v629, "p")
v635 = __prop_set(P_620, "p", 1)
v636 = __prop(P_620, "p")
v630 = self
v638 = (@p = 1)
v639 = @p
v642 = __static_set(v629, "p", 1)
v643 = __static(v629, "p")
v645 = __static_set(P_620, "p", 1)
v646 = __static(P_620, "p")
v640 = self
v648 = __static_set(v640, "p", 1)
v649 = __static(v640, "p")
v652 = __constant_set(v629, "p", 1)
v653 = __constant(v629, "p")
v655 = __constant_set(P_620, "p", 1)
v656 = P_620::P
v650 = self
v658 = __constant_set(v650, "p", 1)
v659 = __constant(v650, "p")
v663 = __foreign_send(v629, "p")
v664 = __foreign_send(P_620, "p")
v665 = __foreign_static("p", "p")
v666 = __foreign_new("p")
v667 = p()
v668 = __foreign_send(v629, "p", 1)
v669 = __foreign_send(P_620, "p", 1)
v670 = __foreign_static("p", "p", 1)
v671 = __foreign_new("p", 1)
v672 = __foreign("p", p: 1)
v673 = __foreign_send(v629, "p", 1, 2)
v674 = __foreign_send(P_620, "p", 1, 2)
v675 = __foreign_static("p", "p", 1, 2)
v676 = __foreign_new("p", 1, 2)
v677 = __foreign("p", p: 2)
v678 = __const("p")
v679 = __const("p")
v680 = nil
def nil_681(*)
    return 10
end
v684 = nil_681()
puts(v684)
v686 = method(:nil_681).call()
puts(v686)
class CNil_688
    attr_accessor :nil
    @@nil = nil
    CNil = nil
    def initialize(*)
    end
    def nil(v691 = 1, *)
        return v691
    end
    def self.nil(v695 = 1, *)
        return v695
    end
end
v697 = CNil_688.new()
v700 = __prop_set(v697, "nil", 1)
v701 = __prop(v697, "nil")
v703 = __prop_set(CNil_688, "nil", 1)
v704 = __prop(CNil_688, "nil")
v698 = self
v706 = (@nil = 1)
v707 = @nil
v710 = __static_set(v697, "nil", 1)
v711 = __static(v697, "nil")
v713 = __static_set(CNil_688, "nil", 1)
v714 = __static(CNil_688, "nil")
v708 = self
v716 = __static_set(v708, "nil", 1)
v717 = __static(v708, "nil")
v720 = __constant_set(v697, "nil", 1)
v721 = __constant(v697, "nil")
v723 = __constant_set(CNil_688, "nil", 1)
v724 = CNil_688::CNil
v718 = self
v726 = __constant_set(v718, "nil", 1)
v727 = __constant(v718, "nil")
v731 = v697.nil()
v732 = CNil_688.nil()
v733 = __foreign_static("nil", "nil")
v734 = __foreign_new("nil")
v735 = __foreign("nil")
v736 = v697.nil(1)
v737 = CNil_688.nil(1)
v738 = __foreign_static("nil", "nil", 1)
v739 = __foreign_new("nil", 1)
v740 = __foreign("nil", nil: 1)
v741 = v697.nil(1, 2)
v742 = CNil_688.nil(1, 2)
v743 = __foreign_static("nil", "nil", 1, 2)
v744 = __foreign_new("nil", 1, 2)
v745 = __foreign("nil", nil: 2)
v746 = __const("nil")
v747 = __const("nil")
v748 = nil
def __749(*)
    return 11
end
v752 = __749()
puts(v752)
v754 = method(:__749).call()
puts(v754)
class C__756
    attr_accessor :_
    @@_ = nil
    C_ = nil
    def initialize(*)
    end
    def _(v759 = 1, *)
        return v759
    end
    def self._(v763 = 1, *)
        return v763
    end
end
v765 = C__756.new()
v768 = __prop_set(v765, "", 1)
v769 = __prop(v765, "")
v771 = __prop_set(C__756, "", 1)
v772 = __prop(C__756, "")
v766 = self
v774 = (@_ = 1)
v775 = @_
v778 = __static_set(v765, "", 1)
v779 = __static(v765, "")
v781 = __static_set(C__756, "", 1)
v782 = __static(C__756, "")
v776 = self
v784 = __static_set(v776, "", 1)
v785 = __static(v776, "")
v788 = __constant_set(v765, "", 1)
v789 = __constant(v765, "")
v791 = __constant_set(C__756, "", 1)
v792 = C__756::C_
v786 = self
v794 = __constant_set(v786, "", 1)
v795 = __constant(v786, "")
v799 = v765._()
v800 = C__756._()
v801 = __foreign_static("", "")
v802 = __foreign_new("")
v803 = __foreign("")
v804 = v765._(1)
v805 = C__756._(1)
v806 = __foreign_static("", "", 1)
v807 = __foreign_new("", 1)
v808 = __foreign("", "": 1)
v809 = v765._(1, 2)
v810 = C__756._(1, 2)
v811 = __foreign_static("", "", 1, 2)
v812 = __foreign_new("", 1, 2)
v813 = __foreign("", "": 2)
v814 = __const("")
v815 = __const("")
v816 = nil
def _1_817(*)
    return 12
end
v820 = _1_817()
puts(v820)
v822 = method(:_1_817).call()
puts(v822)
class C_1_824
    attr_accessor :_1
    @@_1 = nil
    C_1 = nil
    def initialize(*)
    end
    def _1_m(v827 = 1, *)
        return v827
    end
    def self._1_m(v831 = 1, *)
        return v831
    end
end
v833 = C_1_824.new()
v836 = __prop_set(v833, "_1", 1)
v837 = __prop(v833, "_1")
v839 = __prop_set(C_1_824, "_1", 1)
v840 = __prop(C_1_824, "_1")
v834 = self
v842 = (@_1 = 1)
v843 = @_1
v846 = __static_set(v833, "_1", 1)
v847 = __static(v833, "_1")
v849 = __static_set(C_1_824, "_1", 1)
v850 = __static(C_1_824, "_1")
v844 = self
v852 = __static_set(v844, "_1", 1)
v853 = __static(v844, "_1")
v856 = __constant_set(v833, "_1", 1)
v857 = __constant(v833, "_1")
v859 = __constant_set(C_1_824, "_1", 1)
v860 = C_1_824::C_1
v854 = self
v862 = __constant_set(v854, "_1", 1)
v863 = __constant(v854, "_1")
v867 = v833._1_m()
v868 = C_1_824._1_m()
v869 = __foreign_static("_1", "_1")
v870 = __foreign_new("_1")
v871 = __foreign("_1")
v872 = v833._1_m(1)
v873 = C_1_824._1_m(1)
v874 = __foreign_static("_1", "_1", 1)
v875 = __foreign_new("_1", 1)
v876 = __foreign("_1", _1: 1)
v877 = v833._1_m(1, 2)
v878 = C_1_824._1_m(1, 2)
v879 = __foreign_static("_1", "_1", 1, 2)
v880 = __foreign_new("_1", 1, 2)
v881 = __foreign("_1", _1: 2)
v882 = __const("_1")
v883 = __const("_1")
v884 = nil
def _9_885(*)
    return 13
end
v888 = _9_885()
puts(v888)
v890 = method(:_9_885).call()
puts(v890)
class C_9_892
    attr_accessor :_9
    @@_9 = nil
    C_9 = nil
    def initialize(*)
    end
    def _9_m(v895 = 1, *)
        return v895
    end
    def self._9_m(v899 = 1, *)
        return v899
    end
end
v901 = C_9_892.new()
v904 = __prop_set(v901, "_9", 1)
v905 = __prop(v901, "_9")
v907 = __prop_set(C_9_892, "_9", 1)
v908 = __prop(C_9_892, "_9")
v902 = self
v910 = (@_9 = 1)
v911 = @_9
v914 = __static_set(v901, "_9", 1)
v915 = __static(v901, "_9")
v917 = __static_set(C_9_892, "_9", 1)
v918 = __static(C_9_892, "_9")
v912 = self
v920 = __static_set(v912, "_9", 1)
v921 = __static(v912, "_9")
v924 = __constant_set(v901, "_9", 1)
v925 = __constant(v901, "_9")
v927 = __constant_set(C_9_892, "_9", 1)
v928 = C_9_892::C_9
v922 = self
v930 = __constant_set(v922, "_9", 1)
v931 = __constant(v922, "_9")
v935 = v901._9_m()
v936 = C_9_892._9_m()
v937 = __foreign_static("_9", "_9")
v938 = __foreign_new("_9")
v939 = __foreign("_9")
v940 = v901._9_m(1)
v941 = C_9_892._9_m(1)
v942 = __foreign_static("_9", "_9", 1)
v943 = __foreign_new("_9", 1)
v944 = __foreign("_9", _9: 1)
v945 = v901._9_m(1, 2)
v946 = C_9_892._9_m(1, 2)
v947 = __foreign_static("_9", "_9", 1, 2)
v948 = __foreign_new("_9", 1, 2)
v949 = __foreign("_9", _9: 2)
v950 = __const("_9")
v951 = __const("_9")
v952 = nil
def _10_953(*)
    return 14
end
v956 = _10_953()
puts(v956)
v958 = method(:_10_953).call()
puts(v958)
class C_10_960
    attr_accessor :_10
    @@_10 = nil
    C_10 = nil
    def initialize(*)
    end
    def _10(v963 = 1, *)
        return v963
    end
    def self._10(v967 = 1, *)
        return v967
    end
end
v969 = C_10_960.new()
v972 = __prop_set(v969, "_10", 1)
v973 = __prop(v969, "_10")
v975 = __prop_set(C_10_960, "_10", 1)
v976 = __prop(C_10_960, "_10")
v970 = self
v978 = (@_10 = 1)
v979 = @_10
v982 = __static_set(v969, "_10", 1)
v983 = __static(v969, "_10")
v985 = __static_set(C_10_960, "_10", 1)
v986 = __static(C_10_960, "_10")
v980 = self
v988 = __static_set(v980, "_10", 1)
v989 = __static(v980, "_10")
v992 = __constant_set(v969, "_10", 1)
v993 = __constant(v969, "_10")
v995 = __constant_set(C_10_960, "_10", 1)
v996 = C_10_960::C_10
v990 = self
v998 = __constant_set(v990, "_10", 1)
v999 = __constant(v990, "_10")
v1003 = v969._10()
v1004 = C_10_960._10()
v1005 = __foreign_static("_10", "_10")
v1006 = __foreign_new("_10")
v1007 = __foreign("_10")
v1008 = v969._10(1)
v1009 = C_10_960._10(1)
v1010 = __foreign_static("_10", "_10", 1)
v1011 = __foreign_new("_10", 1)
v1012 = __foreign("_10", _10: 1)
v1013 = v969._10(1, 2)
v1014 = C_10_960._10(1, 2)
v1015 = __foreign_static("_10", "_10", 1, 2)
v1016 = __foreign_new("_10", 1, 2)
v1017 = __foreign("_10", _10: 2)
v1018 = __const("_10")
v1019 = __const("_10")
v1020 = nil
def it_1021(*)
    return 15
end
v1024 = it_1021()
puts(v1024)
v1026 = method(:it_1021).call()
puts(v1026)
class It_1028
    attr_accessor :it
    @@it = nil
    It = nil
    def initialize(*)
    end
    def it(v1031 = 1, *)
        return v1031
    end
    def self.it(v1035 = 1, *)
        return v1035
    end
end
v1037 = It_1028.new()
v1040 = __prop_set(v1037, "it", 1)
v1041 = __prop(v1037, "it")
v1043 = __prop_set(It_1028, "it", 1)
v1044 = __prop(It_1028, "it")
v1038 = self
v1046 = (@it = 1)
v1047 = @it
v1050 = __static_set(v1037, "it", 1)
v1051 = __static(v1037, "it")
v1053 = __static_set(It_1028, "it", 1)
v1054 = __static(It_1028, "it")
v1048 = self
v1056 = __static_set(v1048, "it", 1)
v1057 = __static(v1048, "it")
v1060 = __constant_set(v1037, "it", 1)
v1061 = __constant(v1037, "it")
v1063 = __constant_set(It_1028, "it", 1)
v1064 = It_1028::It
v1058 = self
v1066 = __constant_set(v1058, "it", 1)
v1067 = __constant(v1058, "it")
v1071 = v1037.it()
v1072 = It_1028.it()
v1073 = __foreign_static("it", "it")
v1074 = __foreign_new("it")
v1075 = __foreign("it")
v1076 = v1037.it(1)
v1077 = It_1028.it(1)
v1078 = __foreign_static("it", "it", 1)
v1079 = __foreign_new("it", 1)
v1080 = __foreign("it", it: 1)
v1081 = v1037.it(1, 2)
v1082 = It_1028.it(1, 2)
v1083 = __foreign_static("it", "it", 1, 2)
v1084 = __foreign_new("it", 1, 2)
v1085 = __foreign("it", it: 2)
v1086 = __const("it")
v1087 = __const("it")
v1088 = nil
def __method___1089(*)
    return 16
end
v1092 = __method___1089()
puts(v1092)
v1094 = method(:__method___1089).call()
puts(v1094)
class C__method___1096
    attr_accessor :__method__
    @@__method__ = nil
    C__method__ = nil
    def initialize(*)
    end
    def __method__(v1099 = 1, *)
        return v1099
    end
    def self.__method__(v1103 = 1, *)
        return v1103
    end
end
v1105 = C__method___1096.new()
v1108 = __prop_set(v1105, "__method__", 1)
v1109 = __prop(v1105, "__method__")
v1111 = __prop_set(C__method___1096, "__method__", 1)
v1112 = __prop(C__method___1096, "__method__")
v1106 = self
v1114 = (@__method__ = 1)
v1115 = @__method__
v1118 = __static_set(v1105, "__method__", 1)
v1119 = __static(v1105, "__method__")
v1121 = __static_set(C__method___1096, "__method__", 1)
v1122 = __static(C__method___1096, "__method__")
v1116 = self
v1124 = __static_set(v1116, "__method__", 1)
v1125 = __static(v1116, "__method__")
v1128 = __constant_set(v1105, "__method__", 1)
v1129 = __constant(v1105, "__method__")
v1131 = __constant_set(C__method___1096, "__method__", 1)
v1132 = C__method___1096::C__method__
v1126 = self
v1134 = __constant_set(v1126, "__method__", 1)
v1135 = __constant(v1126, "__method__")
v1139 = v1105.__method__()
v1140 = C__method___1096.__method__()
v1141 = __foreign_static("__method__", "__method__")
v1142 = __foreign_new("__method__")
v1143 = __foreign("__method__")
v1144 = v1105.__method__(1)
v1145 = C__method___1096.__method__(1)
v1146 = __foreign_static("__method__", "__method__", 1)
v1147 = __foreign_new("__method__", 1)
v1148 = __foreign("__method__", __method__: 1)
v1149 = v1105.__method__(1, 2)
v1150 = C__method___1096.__method__(1, 2)
v1151 = __foreign_static("__method__", "__method__", 1, 2)
v1152 = __foreign_new("__method__", 1, 2)
v1153 = __foreign("__method__", __method__: 2)
v1154 = __const("__method__")
v1155 = __const("__method__")
v1156 = nil
def __FILE___1157(*)
    return 17
end
v1160 = __FILE___1157()
puts(v1160)
v1162 = method(:__FILE___1157).call()
puts(v1162)
class C__FILE___1164
    attr_accessor :__FILE__
    @@__FILE__ = nil
    C__FILE__ = nil
    def initialize(*)
    end
    def __FILE__(v1167 = 1, *)
        return v1167
    end
    def self.__FILE__(v1171 = 1, *)
        return v1171
    end
end
v1173 = C__FILE___1164.new()
v1176 = __prop_set(v1173, "__FILE__", 1)
v1177 = __prop(v1173, "__FILE__")
v1179 = __prop_set(C__FILE___1164, "__FILE__", 1)
v1180 = __prop(C__FILE___1164, "__FILE__")
v1174 = self
v1182 = (@__FILE__ = 1)
v1183 = @__FILE__
v1186 = __static_set(v1173, "__FILE__", 1)
v1187 = __static(v1173, "__FILE__")
v1189 = __static_set(C__FILE___1164, "__FILE__", 1)
v1190 = __static(C__FILE___1164, "__FILE__")
v1184 = self
v1192 = __static_set(v1184, "__FILE__", 1)
v1193 = __static(v1184, "__FILE__")
v1196 = __constant_set(v1173, "__FILE__", 1)
v1197 = __constant(v1173, "__FILE__")
v1199 = __constant_set(C__FILE___1164, "__FILE__", 1)
v1200 = C__FILE___1164::C__FILE__
v1194 = self
v1202 = __constant_set(v1194, "__FILE__", 1)
v1203 = __constant(v1194, "__FILE__")
v1207 = v1173.__FILE__()
v1208 = C__FILE___1164.__FILE__()
v1209 = __foreign_static("__FILE__", "__FILE__")
v1210 = __foreign_new("__FILE__")
v1211 = __foreign("__FILE__")
v1212 = v1173.__FILE__(1)
v1213 = C__FILE___1164.__FILE__(1)
v1214 = __foreign_static("__FILE__", "__FILE__", 1)
v1215 = __foreign_new("__FILE__", 1)
v1216 = __foreign("__FILE__", __FILE__: 1)
v1217 = v1173.__FILE__(1, 2)
v1218 = C__FILE___1164.__FILE__(1, 2)
v1219 = __foreign_static("__FILE__", "__FILE__", 1, 2)
v1220 = __foreign_new("__FILE__", 1, 2)
v1221 = __foreign("__FILE__", __FILE__: 2)
v1222 = __const("__FILE__")
v1223 = __const("__FILE__")
v1224 = nil
def __dir___1225(*)
    return 18
end
v1228 = __dir___1225()
puts(v1228)
v1230 = method(:__dir___1225).call()
puts(v1230)
class C__dir___1232
    attr_accessor :__dir__
    @@__dir__ = nil
    C__dir__ = nil
    def initialize(*)
    end
    def __dir__(v1235 = 1, *)
        return v1235
    end
    def self.__dir__(v1239 = 1, *)
        return v1239
    end
end
v1241 = C__dir___1232.new()
v1244 = __prop_set(v1241, "__dir__", 1)
v1245 = __prop(v1241, "__dir__")
v1247 = __prop_set(C__dir___1232, "__dir__", 1)
v1248 = __prop(C__dir___1232, "__dir__")
v1242 = self
v1250 = (@__dir__ = 1)
v1251 = @__dir__
v1254 = __static_set(v1241, "__dir__", 1)
v1255 = __static(v1241, "__dir__")
v1257 = __static_set(C__dir___1232, "__dir__", 1)
v1258 = __static(C__dir___1232, "__dir__")
v1252 = self
v1260 = __static_set(v1252, "__dir__", 1)
v1261 = __static(v1252, "__dir__")
v1264 = __constant_set(v1241, "__dir__", 1)
v1265 = __constant(v1241, "__dir__")
v1267 = __constant_set(C__dir___1232, "__dir__", 1)
v1268 = C__dir___1232::C__dir__
v1262 = self
v1270 = __constant_set(v1262, "__dir__", 1)
v1271 = __constant(v1262, "__dir__")
v1275 = v1241.__dir__()
v1276 = C__dir___1232.__dir__()
v1277 = __foreign_static("__dir__", "__dir__")
v1278 = __foreign_new("__dir__")
v1279 = __foreign("__dir__")
v1280 = v1241.__dir__(1)
v1281 = C__dir___1232.__dir__(1)
v1282 = __foreign_static("__dir__", "__dir__", 1)
v1283 = __foreign_new("__dir__", 1)
v1284 = __foreign("__dir__", __dir__: 1)
v1285 = v1241.__dir__(1, 2)
v1286 = C__dir___1232.__dir__(1, 2)
v1287 = __foreign_static("__dir__", "__dir__", 1, 2)
v1288 = __foreign_new("__dir__", 1, 2)
v1289 = __foreign("__dir__", __dir__: 2)
v1290 = __const("__dir__")
v1291 = __const("__dir__")
v1292 = nil
def bEGIN_1293(*)
    return 19
end
v1296 = bEGIN_1293()
puts(v1296)
v1298 = method(:bEGIN_1293).call()
puts(v1298)
class CBEGIN_1300
    attr_accessor :BEGIN
    @@BEGIN = nil
    CBEGIN = nil
    def initialize(*)
    end
    def BEGIN(v1303 = 1, *)
        return v1303
    end
    def self.BEGIN(v1307 = 1, *)
        return v1307
    end
end
v1309 = CBEGIN_1300.new()
v1312 = __prop_set(v1309, "BEGIN", 1)
v1313 = __prop(v1309, "BEGIN")
v1315 = __prop_set(CBEGIN_1300, "BEGIN", 1)
v1316 = __prop(CBEGIN_1300, "BEGIN")
v1310 = self
v1318 = (@BEGIN = 1)
v1319 = @BEGIN
v1322 = __static_set(v1309, "BEGIN", 1)
v1323 = __static(v1309, "BEGIN")
v1325 = __static_set(CBEGIN_1300, "BEGIN", 1)
v1326 = __static(CBEGIN_1300, "BEGIN")
v1320 = self
v1328 = __static_set(v1320, "BEGIN", 1)
v1329 = __static(v1320, "BEGIN")
v1332 = __constant_set(v1309, "BEGIN", 1)
v1333 = __constant(v1309, "BEGIN")
v1335 = __constant_set(CBEGIN_1300, "BEGIN", 1)
v1336 = CBEGIN_1300::CBEGIN
v1330 = self
v1338 = __constant_set(v1330, "BEGIN", 1)
v1339 = __constant(v1330, "BEGIN")
v1343 = v1309.BEGIN()
v1344 = CBEGIN_1300.BEGIN()
v1345 = __foreign_static("BEGIN", "BEGIN")
v1346 = __foreign_new("BEGIN")
v1347 = __foreign("BEGIN")
v1348 = v1309.BEGIN(1)
v1349 = CBEGIN_1300.BEGIN(1)
v1350 = __foreign_static("BEGIN", "BEGIN", 1)
v1351 = __foreign_new("BEGIN", 1)
v1352 = __foreign("BEGIN", BEGIN: 1)
v1353 = v1309.BEGIN(1, 2)
v1354 = CBEGIN_1300.BEGIN(1, 2)
v1355 = __foreign_static("BEGIN", "BEGIN", 1, 2)
v1356 = __foreign_new("BEGIN", 1, 2)
v1357 = __foreign("BEGIN", BEGIN: 2)
v1358 = __const("BEGIN")
v1359 = __const("BEGIN")
v1360 = nil
def defined__1361(*)
    return 20
end
v1364 = defined__1361()
puts(v1364)
v1366 = method(:defined__1361).call()
puts(v1366)
class Defined__1368
    attr_accessor :defined_
    @@defined_ = nil
    Defined_ = nil
    def initialize(*)
    end
    def defined?(v1371 = 1, *)
        return v1371
    end
    def self.defined?(v1375 = 1, *)
        return v1375
    end
end
v1377 = Defined__1368.new()
v1380 = __prop_set(v1377, "defined?", 1)
v1381 = __prop(v1377, "defined?")
v1383 = __prop_set(Defined__1368, "defined?", 1)
v1384 = __prop(Defined__1368, "defined?")
v1378 = self
v1386 = (@defined_ = 1)
v1387 = @defined_
v1390 = __static_set(v1377, "defined?", 1)
v1391 = __static(v1377, "defined?")
v1393 = __static_set(Defined__1368, "defined?", 1)
v1394 = __static(Defined__1368, "defined?")
v1388 = self
v1396 = __static_set(v1388, "defined?", 1)
v1397 = __static(v1388, "defined?")
v1400 = __constant_set(v1377, "defined?", 1)
v1401 = __constant(v1377, "defined?")
v1403 = __constant_set(Defined__1368, "defined?", 1)
v1404 = Defined__1368::Defined_
v1398 = self
v1406 = __constant_set(v1398, "defined?", 1)
v1407 = __constant(v1398, "defined?")
v1411 = v1377.defined?()
v1412 = Defined__1368.defined?()
v1413 = __foreign_static("defined?", "defined?")
v1414 = __foreign_new("defined?")
v1415 = __foreign("defined?")
v1416 = v1377.defined?(1)
v1417 = Defined__1368.defined?(1)
v1418 = __foreign_static("defined?", "defined?", 1)
v1419 = __foreign_new("defined?", 1)
v1420 = __foreign("defined?", "defined?": 1)
v1421 = v1377.defined?(1, 2)
v1422 = Defined__1368.defined?(1, 2)
v1423 = __foreign_static("defined?", "defined?", 1, 2)
v1424 = __foreign_new("defined?", 1, 2)
v1425 = __foreign("defined?", "defined?": 2)
v1426 = __const("defined?")
v1427 = __const("defined?")
v1428 = nil
def class_1429(*)
    return 21
end
v1432 = class_1429()
puts(v1432)
v1434 = method(:class_1429).call()
puts(v1434)
class CClass_1436
    @@class = nil
    CClass = nil
    def initialize(*)
    end
    def class(v1439 = 1, *)
        return v1439
    end
    def self.class(v1443 = 1, *)
        return v1443
    end
end
v1445 = CClass_1436.new()
v1448 = __prop_set(v1445, "class", 1)
v1449 = __prop(v1445, "class")
v1451 = __prop_set(CClass_1436, "class", 1)
v1452 = __prop(CClass_1436, "class")
v1446 = self
v1454 = (@class = 1)
v1455 = @class
v1458 = __static_set(v1445, "class", 1)
v1459 = __static(v1445, "class")
v1461 = __static_set(CClass_1436, "class", 1)
v1462 = __static(CClass_1436, "class")
v1456 = self
v1464 = __static_set(v1456, "class", 1)
v1465 = __static(v1456, "class")
v1468 = __constant_set(v1445, "class", 1)
v1469 = __klass(v1445).name
v1471 = __constant_set(CClass_1436, "class", 1)
v1472 = __klass(CClass_1436).name
v1466 = self
v1474 = __constant_set(v1466, "class", 1)
v1475 = __klass(v1466).name
v1479 = __foreign_send(v1445, "class")
v1480 = __foreign_send(CClass_1436, "class")
v1481 = __foreign_static("class", "class")
v1482 = __foreign_new("class")
v1483 = __foreign("class")
v1484 = __foreign_send(v1445, "class", 1)
v1485 = __foreign_send(CClass_1436, "class", 1)
v1486 = __foreign_static("class", "class", 1)
v1487 = __foreign_new("class", 1)
v1488 = __foreign("class", class: 1)
v1489 = __foreign_send(v1445, "class", 1, 2)
v1490 = __foreign_send(CClass_1436, "class", 1, 2)
v1491 = __foreign_static("class", "class", 1, 2)
v1492 = __foreign_new("class", 1, 2)
v1493 = __foreign("class", class: 2)
v1494 = __const("class")
v1495 = __const("class")
v1496 = nil
def ok__1497(*)
    return 22
end
v1500 = ok__1497()
puts(v1500)
v1502 = method(:ok__1497).call()
puts(v1502)
class Ok__1504
    attr_accessor :ok_
    @@ok_ = nil
    Ok_ = nil
    def initialize(*)
    end
    def ok?(v1507 = 1, *)
        return v1507
    end
    def self.ok?(v1511 = 1, *)
        return v1511
    end
end
v1513 = Ok__1504.new()
v1516 = __prop_set(v1513, "ok?", 1)
v1517 = __prop(v1513, "ok?")
v1519 = __prop_set(Ok__1504, "ok?", 1)
v1520 = __prop(Ok__1504, "ok?")
v1514 = self
v1522 = (@ok_ = 1)
v1523 = @ok_
v1526 = __static_set(v1513, "ok?", 1)
v1527 = __static(v1513, "ok?")
v1529 = __static_set(Ok__1504, "ok?", 1)
v1530 = __static(Ok__1504, "ok?")
v1524 = self
v1532 = __static_set(v1524, "ok?", 1)
v1533 = __static(v1524, "ok?")
v1536 = __constant_set(v1513, "ok?", 1)
v1537 = __constant(v1513, "ok?")
v1539 = __constant_set(Ok__1504, "ok?", 1)
v1540 = Ok__1504::Ok_
v1534 = self
v1542 = __constant_set(v1534, "ok?", 1)
v1543 = __constant(v1534, "ok?")
v1547 = v1513.ok?()
v1548 = Ok__1504.ok?()
v1549 = __foreign_static("ok?", "ok?")
v1550 = __foreign_new("ok?")
v1551 = __foreign("ok?")
v1552 = v1513.ok?(1)
v1553 = Ok__1504.ok?(1)
v1554 = __foreign_static("ok?", "ok?", 1)
v1555 = __foreign_new("ok?", 1)
v1556 = __foreign("ok?", "ok?": 1)
v1557 = v1513.ok?(1, 2)
v1558 = Ok__1504.ok?(1, 2)
v1559 = __foreign_static("ok?", "ok?", 1, 2)
v1560 = __foreign_new("ok?", 1, 2)
v1561 = __foreign("ok?", "ok?": 2)
v1562 = __const("ok?")
v1563 = __const("ok?")
v1564 = nil
def x__1565(*)
    return 23
end
v1568 = x__1565()
puts(v1568)
v1570 = method(:x__1565).call()
puts(v1570)
class X__1572
    attr_accessor :x_
    @@x_ = nil
    X_ = nil
    def initialize(*)
    end
    def x=(v1575 = 1, *)
        return v1575
    end
    def self.x=(v1579 = 1, *)
        return v1579
    end
end
v1581 = X__1572.new()
v1584 = __prop_set(v1581, "x=", 1)
v1585 = __prop(v1581, "x=")
v1587 = __prop_set(X__1572, "x=", 1)
v1588 = __prop(X__1572, "x=")
v1582 = self
v1590 = (@x_ = 1)
v1591 = @x_
v1594 = __static_set(v1581, "x=", 1)
v1595 = __static(v1581, "x=")
v1597 = __static_set(X__1572, "x=", 1)
v1598 = __static(X__1572, "x=")
v1592 = self
v1600 = __static_set(v1592, "x=", 1)
v1601 = __static(v1592, "x=")
v1604 = __constant_set(v1581, "x=", 1)
v1605 = __constant(v1581, "x=")
v1607 = __constant_set(X__1572, "x=", 1)
v1608 = X__1572::X_
v1602 = self
v1610 = __constant_set(v1602, "x=", 1)
v1611 = __constant(v1602, "x=")
v1615 = __foreign_send(v1581, "x=")
v1616 = X__1572.public_send(:x=)
v1617 = __foreign_static("x=", "x=")
v1618 = __foreign_new("x=")
v1619 = __foreign("x=")
v1620 = __foreign_send(v1581, "x=", 1)
v1621 = X__1572.public_send(:x=, 1)
v1622 = __foreign_static("x=", "x=", 1)
v1623 = __foreign_new("x=", 1)
v1624 = __foreign("x=", "x=": 1)
v1625 = __foreign_send(v1581, "x=", 1, 2)
v1626 = X__1572.public_send(:x=, 1, 2)
v1627 = __foreign_static("x=", "x=", 1, 2)
v1628 = __foreign_new("x=", 1, 2)
v1629 = __foreign("x=", "x=": 2)
v1630 = __const("x=")
v1631 = __const("x=")
v1632 = nil
def end_1633(*)
    return 24
end
v1636 = end_1633()
puts(v1636)
v1638 = method(:end_1633).call()
puts(v1638)
class CEnd_1640
    attr_accessor :end
    @@end = nil
    CEnd = nil
    def initialize(*)
    end
    def end(v1643 = 1, *)
        return v1643
    end
    def self.end(v1647 = 1, *)
        return v1647
    end
end
v1649 = CEnd_1640.new()
v1652 = __prop_set(v1649, "end", 1)
v1653 = __prop(v1649, "end")
v1655 = __prop_set(CEnd_1640, "end", 1)
v1656 = __prop(CEnd_1640, "end")
v1650 = self
v1658 = (@end = 1)
v1659 = @end
v1662 = __static_set(v1649, "end", 1)
v1663 = __static(v1649, "end")
v1665 = __static_set(CEnd_1640, "end", 1)
v1666 = __static(CEnd_1640, "end")
v1660 = self
v1668 = __static_set(v1660, "end", 1)
v1669 = __static(v1660, "end")
v1672 = __constant_set(v1649, "end", 1)
v1673 = __constant(v1649, "end")
v1675 = __constant_set(CEnd_1640, "end", 1)
v1676 = CEnd_1640::CEnd
v1670 = self
v1678 = __constant_set(v1670, "end", 1)
v1679 = __constant(v1670, "end")
v1683 = v1649.end()
v1684 = CEnd_1640.end()
v1685 = __foreign_static("end", "end")
v1686 = __foreign_new("end")
v1687 = __foreign("end")
v1688 = v1649.end(1)
v1689 = CEnd_1640.end(1)
v1690 = __foreign_static("end", "end", 1)
v1691 = __foreign_new("end", 1)
v1692 = __foreign("end", end: 1)
v1693 = v1649.end(1, 2)
v1694 = CEnd_1640.end(1, 2)
v1695 = __foreign_static("end", "end", 1, 2)
v1696 = __foreign_new("end", 1, 2)
v1697 = __foreign("end", end: 2)
v1698 = __const("end")
v1699 = __const("end")
v1700 = nil
def a_b_1701(*)
    return 25
end
v1704 = a_b_1701()
puts(v1704)
v1706 = method(:a_b_1701).call()
puts(v1706)
class A_b_1708
    attr_accessor :a_b
    @@a_b = nil
    A_b = nil
    def initialize(*)
    end
    def a_b(v1711 = 1, *)
        return v1711
    end
    def self.a_b(v1715 = 1, *)
        return v1715
    end
end
v1717 = A_b_1708.new()
v1720 = __prop_set(v1717, "a$b", 1)
v1721 = __prop(v1717, "a$b")
v1723 = __prop_set(A_b_1708, "a$b", 1)
v1724 = __prop(A_b_1708, "a$b")
v1718 = self
v1726 = (@a_b = 1)
v1727 = @a_b
v1730 = __static_set(v1717, "a$b", 1)
v1731 = __static(v1717, "a$b")
v1733 = __static_set(A_b_1708, "a$b", 1)
v1734 = __static(A_b_1708, "a$b")
v1728 = self
v1736 = __static_set(v1728, "a$b", 1)
v1737 = __static(v1728, "a$b")
v1740 = __constant_set(v1717, "a$b", 1)
v1741 = __constant(v1717, "a$b")
v1743 = __constant_set(A_b_1708, "a$b", 1)
v1744 = A_b_1708::A_b
v1738 = self
v1746 = __constant_set(v1738, "a$b", 1)
v1747 = __constant(v1738, "a$b")
v1751 = v1717.a_b()
v1752 = A_b_1708.a_b()
v1753 = __foreign_static("a$b", "a$b")
v1754 = __foreign_new("a$b")
v1755 = __foreign("a$b")
v1756 = v1717.a_b(1)
v1757 = A_b_1708.a_b(1)
v1758 = __foreign_static("a$b", "a$b", 1)
v1759 = __foreign_new("a$b", 1)
v1760 = __foreign("a$b", "a$b": 1)
v1761 = v1717.a_b(1, 2)
v1762 = A_b_1708.a_b(1, 2)
v1763 = __foreign_static("a$b", "a$b", 1, 2)
v1764 = __foreign_new("a$b", 1, 2)
v1765 = __foreign("a$b", "a$b": 2)
v1766 = __const("a$b")
v1767 = __const("a$b")
v1768 = nil
def foo_bar_1769(*)
    return 26
end
v1772 = foo_bar_1769()
puts(v1772)
v1774 = method(:foo_bar_1769).call()
puts(v1774)
class Foo_bar_1776
    attr_accessor :Foo_bar
    @@Foo_bar = nil
    Foo_bar = nil
    def initialize(*)
    end
    def Foo_bar(v1779 = 1, *)
        return v1779
    end
    def self.Foo_bar(v1783 = 1, *)
        return v1783
    end
end
v1785 = Foo_bar_1776.new()
v1788 = __prop_set(v1785, "Foo\\bar", 1)
v1789 = __prop(v1785, "Foo\\bar")
v1791 = __prop_set(Foo_bar_1776, "Foo\\bar", 1)
v1792 = __prop(Foo_bar_1776, "Foo\\bar")
v1786 = self
v1794 = (@Foo_bar = 1)
v1795 = @Foo_bar
v1798 = __static_set(v1785, "Foo\\bar", 1)
v1799 = __static(v1785, "Foo\\bar")
v1801 = __static_set(Foo_bar_1776, "Foo\\bar", 1)
v1802 = __static(Foo_bar_1776, "Foo\\bar")
v1796 = self
v1804 = __static_set(v1796, "Foo\\bar", 1)
v1805 = __static(v1796, "Foo\\bar")
v1808 = __constant_set(v1785, "Foo\\bar", 1)
v1809 = __constant(v1785, "Foo\\bar")
v1811 = __constant_set(Foo_bar_1776, "Foo\\bar", 1)
v1812 = Foo_bar_1776::Foo_bar
v1806 = self
v1814 = __constant_set(v1806, "Foo\\bar", 1)
v1815 = __constant(v1806, "Foo\\bar")
v1819 = v1785.Foo_bar()
v1820 = Foo_bar_1776.Foo_bar()
v1821 = __foreign_static("Foo\\bar", "Foo\\bar")
v1822 = __foreign_new("Foo\\bar")
v1823 = __foreign("Foo\\bar")
v1824 = v1785.Foo_bar(1)
v1825 = Foo_bar_1776.Foo_bar(1)
v1826 = __foreign_static("Foo\\bar", "Foo\\bar", 1)
v1827 = __foreign_new("Foo\\bar", 1)
v1828 = __foreign("Foo\\bar", "Foo\\bar": 1)
v1829 = v1785.Foo_bar(1, 2)
v1830 = Foo_bar_1776.Foo_bar(1, 2)
v1831 = __foreign_static("Foo\\bar", "Foo\\bar", 1, 2)
v1832 = __foreign_new("Foo\\bar", 1, 2)
v1833 = __foreign("Foo\\bar", "Foo\\bar": 2)
v1834 = __const("Foo\\bar")
v1835 = __const("Foo\\bar")
v1836 = nil
def _3d_1837(*)
    return 27
end
v1840 = _3d_1837()
puts(v1840)
v1842 = method(:_3d_1837).call()
puts(v1842)
class C_3d_1844
    attr_accessor :_3d
    @@_3d = nil
    C_3d = nil
    def initialize(*)
    end
    def _3d(v1847 = 1, *)
        return v1847
    end
    def self._3d(v1851 = 1, *)
        return v1851
    end
end
v1853 = C_3d_1844.new()
v1856 = __prop_set(v1853, "3d", 1)
v1857 = __prop(v1853, "3d")
v1859 = __prop_set(C_3d_1844, "3d", 1)
v1860 = __prop(C_3d_1844, "3d")
v1854 = self
v1862 = (@_3d = 1)
v1863 = @_3d
v1866 = __static_set(v1853, "3d", 1)
v1867 = __static(v1853, "3d")
v1869 = __static_set(C_3d_1844, "3d", 1)
v1870 = __static(C_3d_1844, "3d")
v1864 = self
v1872 = __static_set(v1864, "3d", 1)
v1873 = __static(v1864, "3d")
v1876 = __constant_set(v1853, "3d", 1)
v1877 = __constant(v1853, "3d")
v1879 = __constant_set(C_3d_1844, "3d", 1)
v1880 = C_3d_1844::C_3d
v1874 = self
v1882 = __constant_set(v1874, "3d", 1)
v1883 = __constant(v1874, "3d")
v1887 = v1853._3d()
v1888 = C_3d_1844._3d()
v1889 = __foreign_static("3d", "3d")
v1890 = __foreign_new("3d")
v1891 = __foreign("3d")
v1892 = v1853._3d(1)
v1893 = C_3d_1844._3d(1)
v1894 = __foreign_static("3d", "3d", 1)
v1895 = __foreign_new("3d", 1)
v1896 = __foreign("3d", "3d": 1)
v1897 = v1853._3d(1, 2)
v1898 = C_3d_1844._3d(1, 2)
v1899 = __foreign_static("3d", "3d", 1, 2)
v1900 = __foreign_new("3d", 1, 2)
v1901 = __foreign("3d", "3d": 2)
v1902 = __const("3d")
v1903 = __const("3d")
v1904 = nil
def __1905(*)
    return 28
end
v1908 = __1905()
puts(v1908)
v1910 = method(:__1905).call()
puts(v1910)
class C__1912
    attr_accessor :_
    @@_ = nil
    C_ = nil
    def initialize(*)
    end
    def _(v1915 = 1, *)
        return v1915
    end
    def self._(v1919 = 1, *)
        return v1919
    end
end
v1921 = C__1912.new()
v1924 = __prop_set(v1921, "\u{e9}", 1)
v1925 = __prop(v1921, "\u{e9}")
v1927 = __prop_set(C__1912, "\u{e9}", 1)
v1928 = __prop(C__1912, "\u{e9}")
v1922 = self
v1930 = (@_ = 1)
v1931 = @_
v1934 = __static_set(v1921, "\u{e9}", 1)
v1935 = __static(v1921, "\u{e9}")
v1937 = __static_set(C__1912, "\u{e9}", 1)
v1938 = __static(C__1912, "\u{e9}")
v1932 = self
v1940 = __static_set(v1932, "\u{e9}", 1)
v1941 = __static(v1932, "\u{e9}")
v1944 = __constant_set(v1921, "\u{e9}", 1)
v1945 = __constant(v1921, "\u{e9}")
v1947 = __constant_set(C__1912, "\u{e9}", 1)
v1948 = C__1912::C_
v1942 = self
v1950 = __constant_set(v1942, "\u{e9}", 1)
v1951 = __constant(v1942, "\u{e9}")
v1955 = v1921._()
v1956 = C__1912._()
v1957 = __foreign_static("\u{e9}", "\u{e9}")
v1958 = __foreign_new("\u{e9}")
v1959 = __foreign("\u{e9}")
v1960 = v1921._(1)
v1961 = C__1912._(1)
v1962 = __foreign_static("\u{e9}", "\u{e9}", 1)
v1963 = __foreign_new("\u{e9}", 1)
v1964 = __foreign("\u{e9}", "\u{e9}": 1)
v1965 = v1921._(1, 2)
v1966 = C__1912._(1, 2)
v1967 = __foreign_static("\u{e9}", "\u{e9}", 1, 2)
v1968 = __foreign_new("\u{e9}", 1, 2)
v1969 = __foreign("\u{e9}", "\u{e9}": 2)
v1970 = __const("\u{e9}")
v1971 = __const("\u{e9}")
v1972 = nil
def cap_1973(*)
    return 29
end
v1976 = cap_1973()
puts(v1976)
v1978 = method(:cap_1973).call()
puts(v1978)
class Cap_1980
    attr_accessor :Cap
    @@Cap = nil
    Cap = nil
    def initialize(*)
    end
    def Cap(v1983 = 1, *)
        return v1983
    end
    def self.Cap(v1987 = 1, *)
        return v1987
    end
end
v1989 = Cap_1980.new()
v1992 = __prop_set(v1989, "Cap", 1)
v1993 = __prop(v1989, "Cap")
v1995 = __prop_set(Cap_1980, "Cap", 1)
v1996 = __prop(Cap_1980, "Cap")
v1990 = self
v1998 = (@Cap = 1)
v1999 = @Cap
v2002 = __static_set(v1989, "Cap", 1)
v2003 = __static(v1989, "Cap")
v2005 = __static_set(Cap_1980, "Cap", 1)
v2006 = __static(Cap_1980, "Cap")
v2000 = self
v2008 = __static_set(v2000, "Cap", 1)
v2009 = __static(v2000, "Cap")
v2012 = __constant_set(v1989, "Cap", 1)
v2013 = __constant(v1989, "Cap")
v2015 = __constant_set(Cap_1980, "Cap", 1)
v2016 = Cap_1980::Cap
v2010 = self
v2018 = __constant_set(v2010, "Cap", 1)
v2019 = __constant(v2010, "Cap")
v2023 = v1989.Cap()
v2024 = Cap_1980.Cap()
v2025 = __foreign_static("Cap", "Cap")
v2026 = __foreign_new("Cap")
v2027 = __foreign("Cap")
v2028 = v1989.Cap(1)
v2029 = Cap_1980.Cap(1)
v2030 = __foreign_static("Cap", "Cap", 1)
v2031 = __foreign_new("Cap", 1)
v2032 = __foreign("Cap", Cap: 1)
v2033 = v1989.Cap(1, 2)
v2034 = Cap_1980.Cap(1, 2)
v2035 = __foreign_static("Cap", "Cap", 1, 2)
v2036 = __foreign_new("Cap", 1, 2)
v2037 = __foreign("Cap", Cap: 2)
v2038 = __const("Cap")
v2039 = __const("Cap")
v2040 = nil
def self_2041(*)
    return 30
end
v2044 = self_2041()
puts(v2044)
v2046 = method(:self_2041).call()
puts(v2046)
class CSelf_2048
    attr_accessor :self
    @@self = nil
    CSelf = nil
    def initialize(*)
    end
    def self(v2051 = 1, *)
        return v2051
    end
    def self.self(v2055 = 1, *)
        return v2055
    end
end
v2057 = CSelf_2048.new()
v2060 = __prop_set(v2057, "self", 1)
v2061 = __prop(v2057, "self")
v2063 = __prop_set(CSelf_2048, "self", 1)
v2064 = __prop(CSelf_2048, "self")
v2058 = self
v2066 = (@self = 1)
v2067 = @self
v2070 = __static_set(v2057, "self", 1)
v2071 = __static(v2057, "self")
v2073 = __static_set(CSelf_2048, "self", 1)
v2074 = __static(CSelf_2048, "self")
v2068 = self
v2076 = __static_set(v2068, "self", 1)
v2077 = __static(v2068, "self")
v2080 = __constant_set(v2057, "self", 1)
v2081 = __constant(v2057, "self")
v2083 = __constant_set(CSelf_2048, "self", 1)
v2084 = CSelf_2048::CSelf
v2078 = self
v2086 = __constant_set(v2078, "self", 1)
v2087 = __constant(v2078, "self")
v2091 = v2057.self()
v2092 = CSelf_2048.self()
v2093 = __klass(self).self()
v2094 = __foreign_new("self")
v2095 = __foreign("self")
v2096 = v2057.self(1)
v2097 = CSelf_2048.self(1)
v2098 = __klass(self).self(1)
v2099 = __foreign_new("self", 1)
v2100 = __foreign("self", self: 1)
v2101 = v2057.self(1, 2)
v2102 = CSelf_2048.self(1, 2)
v2103 = __klass(self).self(1, 2)
v2104 = __foreign_new("self", 1, 2)
v2105 = __foreign("self", self: 2)
v2106 = __klass(self)
v2107 = __klass(self)
v2108 = nil
def p_2109(*)
    return 31
end
v2112 = p_2109()
puts(v2112)
v2114 = method(:p_2109).call()
puts(v2114)
class P_2116
    attr_accessor :p
    @@p = nil
    P = nil
    def initialize(*)
    end
    def p(v2119 = 1, *)
        return v2119
    end
    def self.p(v2123 = 1, *)
        return v2123
    end
end
v2125 = P_2116.new()
v2128 = __prop_set(v2125, "p", 1)
v2129 = __prop(v2125, "p")
v2131 = __prop_set(P_2116, "p", 1)
v2132 = __prop(P_2116, "p")
v2126 = self
v2134 = (@p = 1)
v2135 = @p
v2138 = __static_set(v2125, "p", 1)
v2139 = __static(v2125, "p")
v2141 = __static_set(P_2116, "p", 1)
v2142 = __static(P_2116, "p")
v2136 = self
v2144 = __static_set(v2136, "p", 1)
v2145 = __static(v2136, "p")
v2148 = __constant_set(v2125, "p", 1)
v2149 = __constant(v2125, "p")
v2151 = __constant_set(P_2116, "p", 1)
v2152 = P_2116::P
v2146 = self
v2154 = __constant_set(v2146, "p", 1)
v2155 = __constant(v2146, "p")
v2159 = __foreign_send(v2125, "p")
v2160 = __foreign_send(P_2116, "p")
v2161 = __foreign_static("p", "p")
v2162 = __foreign_new("p")
v2163 = p()
v2164 = __foreign_send(v2125, "p", 1)
v2165 = __foreign_send(P_2116, "p", 1)
v2166 = __foreign_static("p", "p", 1)
v2167 = __foreign_new("p", 1)
v2168 = __foreign("p", p: 1)
v2169 = __foreign_send(v2125, "p", 1, 2)
v2170 = __foreign_send(P_2116, "p", 1, 2)
v2171 = __foreign_static("p", "p", 1, 2)
v2172 = __foreign_new("p", 1, 2)
v2173 = __foreign("p", p: 2)
v2174 = __const("p")
v2175 = __const("p")
v2176 = nil
def nil_2177(*)
    return 32
end
v2180 = nil_2177()
puts(v2180)
v2182 = method(:nil_2177).call()
puts(v2182)
class CNil_2184
    attr_accessor :nil
    @@nil = nil
    CNil = nil
    def initialize(*)
    end
    def nil(v2187 = 1, *)
        return v2187
    end
    def self.nil(v2191 = 1, *)
        return v2191
    end
end
v2193 = CNil_2184.new()
v2196 = __prop_set(v2193, "nil", 1)
v2197 = __prop(v2193, "nil")
v2199 = __prop_set(CNil_2184, "nil", 1)
v2200 = __prop(CNil_2184, "nil")
v2194 = self
v2202 = (@nil = 1)
v2203 = @nil
v2206 = __static_set(v2193, "nil", 1)
v2207 = __static(v2193, "nil")
v2209 = __static_set(CNil_2184, "nil", 1)
v2210 = __static(CNil_2184, "nil")
v2204 = self
v2212 = __static_set(v2204, "nil", 1)
v2213 = __static(v2204, "nil")
v2216 = __constant_set(v2193, "nil", 1)
v2217 = __constant(v2193, "nil")
v2219 = __constant_set(CNil_2184, "nil", 1)
v2220 = CNil_2184::CNil
v2214 = self
v2222 = __constant_set(v2214, "nil", 1)
v2223 = __constant(v2214, "nil")
v2227 = v2193.nil()
v2228 = CNil_2184.nil()
v2229 = __foreign_static("nil", "nil")
v2230 = __foreign_new("nil")
v2231 = __foreign("nil")
v2232 = v2193.nil(1)
v2233 = CNil_2184.nil(1)
v2234 = __foreign_static("nil", "nil", 1)
v2235 = __foreign_new("nil", 1)
v2236 = __foreign("nil", nil: 1)
v2237 = v2193.nil(1, 2)
v2238 = CNil_2184.nil(1, 2)
v2239 = __foreign_static("nil", "nil", 1, 2)
v2240 = __foreign_new("nil", 1, 2)
v2241 = __foreign("nil", nil: 2)
v2242 = __const("nil")
v2243 = __const("nil")
v2244 = nil
def __2245(*)
    return 33
end
v2248 = __2245()
puts(v2248)
v2250 = method(:__2245).call()
puts(v2250)
class C__2252
    attr_accessor :_
    @@_ = nil
    C_ = nil
    def initialize(*)
    end
    def _(v2255 = 1, *)
        return v2255
    end
    def self._(v2259 = 1, *)
        return v2259
    end
end
v2261 = C__2252.new()
v2264 = __prop_set(v2261, "", 1)
v2265 = __prop(v2261, "")
v2267 = __prop_set(C__2252, "", 1)
v2268 = __prop(C__2252, "")
v2262 = self
v2270 = (@_ = 1)
v2271 = @_
v2274 = __static_set(v2261, "", 1)
v2275 = __static(v2261, "")
v2277 = __static_set(C__2252, "", 1)
v2278 = __static(C__2252, "")
v2272 = self
v2280 = __static_set(v2272, "", 1)
v2281 = __static(v2272, "")
v2284 = __constant_set(v2261, "", 1)
v2285 = __constant(v2261, "")
v2287 = __constant_set(C__2252, "", 1)
v2288 = C__2252::C_
v2282 = self
v2290 = __constant_set(v2282, "", 1)
v2291 = __constant(v2282, "")
v2295 = v2261._()
v2296 = C__2252._()
v2297 = __foreign_static("", "")
v2298 = __foreign_new("")
v2299 = __foreign("")
v2300 = v2261._(1)
v2301 = C__2252._(1)
v2302 = __foreign_static("", "", 1)
v2303 = __foreign_new("", 1)
v2304 = __foreign("", "": 1)
v2305 = v2261._(1, 2)
v2306 = C__2252._(1, 2)
v2307 = __foreign_static("", "", 1, 2)
v2308 = __foreign_new("", 1, 2)
v2309 = __foreign("", "": 2)
v2310 = __const("")
v2311 = __const("")
v2312 = nil
def _1_2313(*)
    return 34
end
v2316 = _1_2313()
puts(v2316)
v2318 = method(:_1_2313).call()
puts(v2318)
class C_1_2320
    attr_accessor :_1
    @@_1 = nil
    C_1 = nil
    def initialize(*)
    end
    def _1_m(v2323 = 1, *)
        return v2323
    end
    def self._1_m(v2327 = 1, *)
        return v2327
    end
end
v2329 = C_1_2320.new()
v2332 = __prop_set(v2329, "_1", 1)
v2333 = __prop(v2329, "_1")
v2335 = __prop_set(C_1_2320, "_1", 1)
v2336 = __prop(C_1_2320, "_1")
v2330 = self
v2338 = (@_1 = 1)
v2339 = @_1
v2342 = __static_set(v2329, "_1", 1)
v2343 = __static(v2329, "_1")
v2345 = __static_set(C_1_2320, "_1", 1)
v2346 = __static(C_1_2320, "_1")
v2340 = self
v2348 = __static_set(v2340, "_1", 1)
v2349 = __static(v2340, "_1")
v2352 = __constant_set(v2329, "_1", 1)
v2353 = __constant(v2329, "_1")
v2355 = __constant_set(C_1_2320, "_1", 1)
v2356 = C_1_2320::C_1
v2350 = self
v2358 = __constant_set(v2350, "_1", 1)
v2359 = __constant(v2350, "_1")
v2363 = v2329._1_m()
v2364 = C_1_2320._1_m()
v2365 = __foreign_static("_1", "_1")
v2366 = __foreign_new("_1")
v2367 = __foreign("_1")
v2368 = v2329._1_m(1)
v2369 = C_1_2320._1_m(1)
v2370 = __foreign_static("_1", "_1", 1)
v2371 = __foreign_new("_1", 1)
v2372 = __foreign("_1", _1: 1)
v2373 = v2329._1_m(1, 2)
v2374 = C_1_2320._1_m(1, 2)
v2375 = __foreign_static("_1", "_1", 1, 2)
v2376 = __foreign_new("_1", 1, 2)
v2377 = __foreign("_1", _1: 2)
v2378 = __const("_1")
v2379 = __const("_1")
v2380 = nil
def _9_2381(*)
    return 35
end
v2384 = _9_2381()
puts(v2384)
v2386 = method(:_9_2381).call()
puts(v2386)
class C_9_2388
    attr_accessor :_9
    @@_9 = nil
    C_9 = nil
    def initialize(*)
    end
    def _9_m(v2391 = 1, *)
        return v2391
    end
    def self._9_m(v2395 = 1, *)
        return v2395
    end
end
v2397 = C_9_2388.new()
v2400 = __prop_set(v2397, "_9", 1)
v2401 = __prop(v2397, "_9")
v2403 = __prop_set(C_9_2388, "_9", 1)
v2404 = __prop(C_9_2388, "_9")
v2398 = self
v2406 = (@_9 = 1)
v2407 = @_9
v2410 = __static_set(v2397, "_9", 1)
v2411 = __static(v2397, "_9")
v2413 = __static_set(C_9_2388, "_9", 1)
v2414 = __static(C_9_2388, "_9")
v2408 = self
v2416 = __static_set(v2408, "_9", 1)
v2417 = __static(v2408, "_9")
v2420 = __constant_set(v2397, "_9", 1)
v2421 = __constant(v2397, "_9")
v2423 = __constant_set(C_9_2388, "_9", 1)
v2424 = C_9_2388::C_9
v2418 = self
v2426 = __constant_set(v2418, "_9", 1)
v2427 = __constant(v2418, "_9")
v2431 = v2397._9_m()
v2432 = C_9_2388._9_m()
v2433 = __foreign_static("_9", "_9")
v2434 = __foreign_new("_9")
v2435 = __foreign("_9")
v2436 = v2397._9_m(1)
v2437 = C_9_2388._9_m(1)
v2438 = __foreign_static("_9", "_9", 1)
v2439 = __foreign_new("_9", 1)
v2440 = __foreign("_9", _9: 1)
v2441 = v2397._9_m(1, 2)
v2442 = C_9_2388._9_m(1, 2)
v2443 = __foreign_static("_9", "_9", 1, 2)
v2444 = __foreign_new("_9", 1, 2)
v2445 = __foreign("_9", _9: 2)
v2446 = __const("_9")
v2447 = __const("_9")
v2448 = nil
def _10_2449(*)
    return 36
end
v2452 = _10_2449()
puts(v2452)
v2454 = method(:_10_2449).call()
puts(v2454)
class C_10_2456
    attr_accessor :_10
    @@_10 = nil
    C_10 = nil
    def initialize(*)
    end
    def _10(v2459 = 1, *)
        return v2459
    end
    def self._10(v2463 = 1, *)
        return v2463
    end
end
v2465 = C_10_2456.new()
v2468 = __prop_set(v2465, "_10", 1)
v2469 = __prop(v2465, "_10")
v2471 = __prop_set(C_10_2456, "_10", 1)
v2472 = __prop(C_10_2456, "_10")
v2466 = self
v2474 = (@_10 = 1)
v2475 = @_10
v2478 = __static_set(v2465, "_10", 1)
v2479 = __static(v2465, "_10")
v2481 = __static_set(C_10_2456, "_10", 1)
v2482 = __static(C_10_2456, "_10")
v2476 = self
v2484 = __static_set(v2476, "_10", 1)
v2485 = __static(v2476, "_10")
v2488 = __constant_set(v2465, "_10", 1)
v2489 = __constant(v2465, "_10")
v2491 = __constant_set(C_10_2456, "_10", 1)
v2492 = C_10_2456::C_10
v2486 = self
v2494 = __constant_set(v2486, "_10", 1)
v2495 = __constant(v2486, "_10")
v2499 = v2465._10()
v2500 = C_10_2456._10()
v2501 = __foreign_static("_10", "_10")
v2502 = __foreign_new("_10")
v2503 = __foreign("_10")
v2504 = v2465._10(1)
v2505 = C_10_2456._10(1)
v2506 = __foreign_static("_10", "_10", 1)
v2507 = __foreign_new("_10", 1)
v2508 = __foreign("_10", _10: 1)
v2509 = v2465._10(1, 2)
v2510 = C_10_2456._10(1, 2)
v2511 = __foreign_static("_10", "_10", 1, 2)
v2512 = __foreign_new("_10", 1, 2)
v2513 = __foreign("_10", _10: 2)
v2514 = __const("_10")
v2515 = __const("_10")
v2516 = nil
def it_2517(*)
    return 37
end
v2520 = it_2517()
puts(v2520)
v2522 = method(:it_2517).call()
puts(v2522)
class It_2524
    attr_accessor :it
    @@it = nil
    It = nil
    def initialize(*)
    end
    def it(v2527 = 1, *)
        return v2527
    end
    def self.it(v2531 = 1, *)
        return v2531
    end
end
v2533 = It_2524.new()
v2536 = __prop_set(v2533, "it", 1)
v2537 = __prop(v2533, "it")
v2539 = __prop_set(It_2524, "it", 1)
v2540 = __prop(It_2524, "it")
v2534 = self
v2542 = (@it = 1)
v2543 = @it
v2546 = __static_set(v2533, "it", 1)
v2547 = __static(v2533, "it")
v2549 = __static_set(It_2524, "it", 1)
v2550 = __static(It_2524, "it")
v2544 = self
v2552 = __static_set(v2544, "it", 1)
v2553 = __static(v2544, "it")
v2556 = __constant_set(v2533, "it", 1)
v2557 = __constant(v2533, "it")
v2559 = __constant_set(It_2524, "it", 1)
v2560 = It_2524::It
v2554 = self
v2562 = __constant_set(v2554, "it", 1)
v2563 = __constant(v2554, "it")
v2567 = v2533.it()
v2568 = It_2524.it()
v2569 = __foreign_static("it", "it")
v2570 = __foreign_new("it")
v2571 = __foreign("it")
v2572 = v2533.it(1)
v2573 = It_2524.it(1)
v2574 = __foreign_static("it", "it", 1)
v2575 = __foreign_new("it", 1)
v2576 = __foreign("it", it: 1)
v2577 = v2533.it(1, 2)
v2578 = It_2524.it(1, 2)
v2579 = __foreign_static("it", "it", 1, 2)
v2580 = __foreign_new("it", 1, 2)
v2581 = __foreign("it", it: 2)
v2582 = __const("it")
v2583 = __const("it")
v2584 = nil
def __method___2585(*)
    return 38
end
v2588 = __method___2585()
puts(v2588)
v2590 = method(:__method___2585).call()
puts(v2590)
class C__method___2592
    attr_accessor :__method__
    @@__method__ = nil
    C__method__ = nil
    def initialize(*)
    end
    def __method__(v2595 = 1, *)
        return v2595
    end
    def self.__method__(v2599 = 1, *)
        return v2599
    end
end
v2601 = C__method___2592.new()
v2604 = __prop_set(v2601, "__method__", 1)
v2605 = __prop(v2601, "__method__")
v2607 = __prop_set(C__method___2592, "__method__", 1)
v2608 = __prop(C__method___2592, "__method__")
v2602 = self
v2610 = (@__method__ = 1)
v2611 = @__method__
v2614 = __static_set(v2601, "__method__", 1)
v2615 = __static(v2601, "__method__")
v2617 = __static_set(C__method___2592, "__method__", 1)
v2618 = __static(C__method___2592, "__method__")
v2612 = self
v2620 = __static_set(v2612, "__method__", 1)
v2621 = __static(v2612, "__method__")
v2624 = __constant_set(v2601, "__method__", 1)
v2625 = __constant(v2601, "__method__")
v2627 = __constant_set(C__method___2592, "__method__", 1)
v2628 = C__method___2592::C__method__
v2622 = self
v2630 = __constant_set(v2622, "__method__", 1)
v2631 = __constant(v2622, "__method__")
v2635 = v2601.__method__()
v2636 = C__method___2592.__method__()
v2637 = __foreign_static("__method__", "__method__")
v2638 = __foreign_new("__method__")
v2639 = __foreign("__method__")
v2640 = v2601.__method__(1)
v2641 = C__method___2592.__method__(1)
v2642 = __foreign_static("__method__", "__method__", 1)
v2643 = __foreign_new("__method__", 1)
v2644 = __foreign("__method__", __method__: 1)
v2645 = v2601.__method__(1, 2)
v2646 = C__method___2592.__method__(1, 2)
v2647 = __foreign_static("__method__", "__method__", 1, 2)
v2648 = __foreign_new("__method__", 1, 2)
v2649 = __foreign("__method__", __method__: 2)
v2650 = __const("__method__")
v2651 = __const("__method__")
v2652 = nil
def __FILE___2653(*)
    return 39
end
v2656 = __FILE___2653()
puts(v2656)
v2658 = method(:__FILE___2653).call()
puts(v2658)
class C__FILE___2660
    attr_accessor :__FILE__
    @@__FILE__ = nil
    C__FILE__ = nil
    def initialize(*)
    end
    def __FILE__(v2663 = 1, *)
        return v2663
    end
    def self.__FILE__(v2667 = 1, *)
        return v2667
    end
end
v2669 = C__FILE___2660.new()
v2672 = __prop_set(v2669, "__FILE__", 1)
v2673 = __prop(v2669, "__FILE__")
v2675 = __prop_set(C__FILE___2660, "__FILE__", 1)
v2676 = __prop(C__FILE___2660, "__FILE__")
v2670 = self
v2678 = (@__FILE__ = 1)
v2679 = @__FILE__
v2682 = __static_set(v2669, "__FILE__", 1)
v2683 = __static(v2669, "__FILE__")
v2685 = __static_set(C__FILE___2660, "__FILE__", 1)
v2686 = __static(C__FILE___2660, "__FILE__")
v2680 = self
v2688 = __static_set(v2680, "__FILE__", 1)
v2689 = __static(v2680, "__FILE__")
v2692 = __constant_set(v2669, "__FILE__", 1)
v2693 = __constant(v2669, "__FILE__")
v2695 = __constant_set(C__FILE___2660, "__FILE__", 1)
v2696 = C__FILE___2660::C__FILE__
v2690 = self
v2698 = __constant_set(v2690, "__FILE__", 1)
v2699 = __constant(v2690, "__FILE__")
v2703 = v2669.__FILE__()
v2704 = C__FILE___2660.__FILE__()
v2705 = __foreign_static("__FILE__", "__FILE__")
v2706 = __foreign_new("__FILE__")
v2707 = __foreign("__FILE__")
v2708 = v2669.__FILE__(1)
v2709 = C__FILE___2660.__FILE__(1)
v2710 = __foreign_static("__FILE__", "__FILE__", 1)
v2711 = __foreign_new("__FILE__", 1)
v2712 = __foreign("__FILE__", __FILE__: 1)
v2713 = v2669.__FILE__(1, 2)
v2714 = C__FILE___2660.__FILE__(1, 2)
v2715 = __foreign_static("__FILE__", "__FILE__", 1, 2)
v2716 = __foreign_new("__FILE__", 1, 2)
v2717 = __foreign("__FILE__", __FILE__: 2)
v2718 = __const("__FILE__")
v2719 = __const("__FILE__")
v2720 = nil
def __dir___2721(*)
    return 40
end
v2724 = __dir___2721()
puts(v2724)
v2726 = method(:__dir___2721).call()
puts(v2726)
class C__dir___2728
    attr_accessor :__dir__
    @@__dir__ = nil
    C__dir__ = nil
    def initialize(*)
    end
    def __dir__(v2731 = 1, *)
        return v2731
    end
    def self.__dir__(v2735 = 1, *)
        return v2735
    end
end
v2737 = C__dir___2728.new()
v2740 = __prop_set(v2737, "__dir__", 1)
v2741 = __prop(v2737, "__dir__")
v2743 = __prop_set(C__dir___2728, "__dir__", 1)
v2744 = __prop(C__dir___2728, "__dir__")
v2738 = self
v2746 = (@__dir__ = 1)
v2747 = @__dir__
v2750 = __static_set(v2737, "__dir__", 1)
v2751 = __static(v2737, "__dir__")
v2753 = __static_set(C__dir___2728, "__dir__", 1)
v2754 = __static(C__dir___2728, "__dir__")
v2748 = self
v2756 = __static_set(v2748, "__dir__", 1)
v2757 = __static(v2748, "__dir__")
v2760 = __constant_set(v2737, "__dir__", 1)
v2761 = __constant(v2737, "__dir__")
v2763 = __constant_set(C__dir___2728, "__dir__", 1)
v2764 = C__dir___2728::C__dir__
v2758 = self
v2766 = __constant_set(v2758, "__dir__", 1)
v2767 = __constant(v2758, "__dir__")
v2771 = v2737.__dir__()
v2772 = C__dir___2728.__dir__()
v2773 = __foreign_static("__dir__", "__dir__")
v2774 = __foreign_new("__dir__")
v2775 = __foreign("__dir__")
v2776 = v2737.__dir__(1)
v2777 = C__dir___2728.__dir__(1)
v2778 = __foreign_static("__dir__", "__dir__", 1)
v2779 = __foreign_new("__dir__", 1)
v2780 = __foreign("__dir__", __dir__: 1)
v2781 = v2737.__dir__(1, 2)
v2782 = C__dir___2728.__dir__(1, 2)
v2783 = __foreign_static("__dir__", "__dir__", 1, 2)
v2784 = __foreign_new("__dir__", 1, 2)
v2785 = __foreign("__dir__", __dir__: 2)
v2786 = __const("__dir__")
v2787 = __const("__dir__")
v2788 = nil
def bEGIN_2789(*)
    return 41
end
v2792 = bEGIN_2789()
puts(v2792)
v2794 = method(:bEGIN_2789).call()
puts(v2794)
class CBEGIN_2796
    attr_accessor :BEGIN
    @@BEGIN = nil
    CBEGIN = nil
    def initialize(*)
    end
    def BEGIN(v2799 = 1, *)
        return v2799
    end
    def self.BEGIN(v2803 = 1, *)
        return v2803
    end
end
v2805 = CBEGIN_2796.new()
v2808 = __prop_set(v2805, "BEGIN", 1)
v2809 = __prop(v2805, "BEGIN")
v2811 = __prop_set(CBEGIN_2796, "BEGIN", 1)
v2812 = __prop(CBEGIN_2796, "BEGIN")
v2806 = self
v2814 = (@BEGIN = 1)
v2815 = @BEGIN
v2818 = __static_set(v2805, "BEGIN", 1)
v2819 = __static(v2805, "BEGIN")
v2821 = __static_set(CBEGIN_2796, "BEGIN", 1)
v2822 = __static(CBEGIN_2796, "BEGIN")
v2816 = self
v2824 = __static_set(v2816, "BEGIN", 1)
v2825 = __static(v2816, "BEGIN")
v2828 = __constant_set(v2805, "BEGIN", 1)
v2829 = __constant(v2805, "BEGIN")
v2831 = __constant_set(CBEGIN_2796, "BEGIN", 1)
v2832 = CBEGIN_2796::CBEGIN
v2826 = self
v2834 = __constant_set(v2826, "BEGIN", 1)
v2835 = __constant(v2826, "BEGIN")
v2839 = v2805.BEGIN()
v2840 = CBEGIN_2796.BEGIN()
v2841 = __foreign_static("BEGIN", "BEGIN")
v2842 = __foreign_new("BEGIN")
v2843 = __foreign("BEGIN")
v2844 = v2805.BEGIN(1)
v2845 = CBEGIN_2796.BEGIN(1)
v2846 = __foreign_static("BEGIN", "BEGIN", 1)
v2847 = __foreign_new("BEGIN", 1)
v2848 = __foreign("BEGIN", BEGIN: 1)
v2849 = v2805.BEGIN(1, 2)
v2850 = CBEGIN_2796.BEGIN(1, 2)
v2851 = __foreign_static("BEGIN", "BEGIN", 1, 2)
v2852 = __foreign_new("BEGIN", 1, 2)
v2853 = __foreign("BEGIN", BEGIN: 2)
v2854 = __const("BEGIN")
v2855 = __const("BEGIN")
v2856 = nil
def defined__2857(*)
    return 42
end
v2860 = defined__2857()
puts(v2860)
v2862 = method(:defined__2857).call()
puts(v2862)
class Defined__2864
    attr_accessor :defined_
    @@defined_ = nil
    Defined_ = nil
    def initialize(*)
    end
    def defined?(v2867 = 1, *)
        return v2867
    end
    def self.defined?(v2871 = 1, *)
        return v2871
    end
end
v2873 = Defined__2864.new()
v2876 = __prop_set(v2873, "defined?", 1)
v2877 = __prop(v2873, "defined?")
v2879 = __prop_set(Defined__2864, "defined?", 1)
v2880 = __prop(Defined__2864, "defined?")
v2874 = self
v2882 = (@defined_ = 1)
v2883 = @defined_
v2886 = __static_set(v2873, "defined?", 1)
v2887 = __static(v2873, "defined?")
v2889 = __static_set(Defined__2864, "defined?", 1)
v2890 = __static(Defined__2864, "defined?")
v2884 = self
v2892 = __static_set(v2884, "defined?", 1)
v2893 = __static(v2884, "defined?")
v2896 = __constant_set(v2873, "defined?", 1)
v2897 = __constant(v2873, "defined?")
v2899 = __constant_set(Defined__2864, "defined?", 1)
v2900 = Defined__2864::Defined_
v2894 = self
v2902 = __constant_set(v2894, "defined?", 1)
v2903 = __constant(v2894, "defined?")
v2907 = v2873.defined?()
v2908 = Defined__2864.defined?()
v2909 = __foreign_static("defined?", "defined?")
v2910 = __foreign_new("defined?")
v2911 = __foreign("defined?")
v2912 = v2873.defined?(1)
v2913 = Defined__2864.defined?(1)
v2914 = __foreign_static("defined?", "defined?", 1)
v2915 = __foreign_new("defined?", 1)
v2916 = __foreign("defined?", "defined?": 1)
v2917 = v2873.defined?(1, 2)
v2918 = Defined__2864.defined?(1, 2)
v2919 = __foreign_static("defined?", "defined?", 1, 2)
v2920 = __foreign_new("defined?", 1, 2)
v2921 = __foreign("defined?", "defined?": 2)
v2922 = __const("defined?")
v2923 = __const("defined?")
v2924 = nil
def class_2925(*)
    return 43
end
v2928 = class_2925()
puts(v2928)
v2930 = method(:class_2925).call()
puts(v2930)
class CClass_2932
    @@class = nil
    CClass = nil
    def initialize(*)
    end
    def class(v2935 = 1, *)
        return v2935
    end
    def self.class(v2939 = 1, *)
        return v2939
    end
end
v2941 = CClass_2932.new()
v2944 = __prop_set(v2941, "class", 1)
v2945 = __prop(v2941, "class")
v2947 = __prop_set(CClass_2932, "class", 1)
v2948 = __prop(CClass_2932, "class")
v2942 = self
v2950 = (@class = 1)
v2951 = @class
v2954 = __static_set(v2941, "class", 1)
v2955 = __static(v2941, "class")
v2957 = __static_set(CClass_2932, "class", 1)
v2958 = __static(CClass_2932, "class")
v2952 = self
v2960 = __static_set(v2952, "class", 1)
v2961 = __static(v2952, "class")
v2964 = __constant_set(v2941, "class", 1)
v2965 = __klass(v2941).name
v2967 = __constant_set(CClass_2932, "class", 1)
v2968 = __klass(CClass_2932).name
v2962 = self
v2970 = __constant_set(v2962, "class", 1)
v2971 = __klass(v2962).name
v2975 = __foreign_send(v2941, "class")
v2976 = __foreign_send(CClass_2932, "class")
v2977 = __foreign_static("class", "class")
v2978 = __foreign_new("class")
v2979 = __foreign("class")
v2980 = __foreign_send(v2941, "class", 1)
v2981 = __foreign_send(CClass_2932, "class", 1)
v2982 = __foreign_static("class", "class", 1)
v2983 = __foreign_new("class", 1)
v2984 = __foreign("class", class: 1)
v2985 = __foreign_send(v2941, "class", 1, 2)
v2986 = __foreign_send(CClass_2932, "class", 1, 2)
v2987 = __foreign_static("class", "class", 1, 2)
v2988 = __foreign_new("class", 1, 2)
v2989 = __foreign("class", class: 2)
v2990 = __const("class")
v2991 = __const("class")
v2992 = nil
