class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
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
def __ushr(left, right)
    (__to_i(left) & 0xffffffff) >> (__to_i(right) & 31)
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __const(name)
    path = name.to_s.delete_prefix("\\").gsub("\\", "::")
    path.split("::").any? { |part| SEQ_DENIED.include?(part) } ? nil : Object.const_get(path)
rescue NameError, LoadError
    nil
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
def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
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
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
def shouldBe_1(v4 = nil, v5 = nil, *)
    v6 = (v4 != v5)
    if v6
        v9 = "Expected #{v5} but got #{v4}"
        v10 = StandardError.new(v9)
        raise(__thrown(v10))
    end
end
def refMod_2(v12 = nil, v13 = nil, *)
    v14 = (v12 / v13 rescue __js_op(:/, v12, v13))
    v15 = (v14 * v13 rescue __js_op(:*, v14, v13))
    v16 = (v12 - v15 rescue __js_op(:-, v12, v15))
    return v16
end
def checkRepeated_3(v18 = nil, v19 = nil, *)
    v364 = (v19 * v19 rescue __js_op(:*, v19, v19))
    v366 = (v364 - 3 rescue __js_op(:-, v364, 3))
    v367 = checkRepeated_3(v19, v366)
    v21 = 0
    while (v21 < 150 rescue __js_op(:<, v21, 150))
        v25 = (v19 % v18 rescue __js_op(:%, v19, v18))
        v26 = refMod_2(v19, v18)
        v27 = shouldBe_1(v25, v26)
        v29 = (v25 < 0 rescue __js_op(:<, v25, 0))
        v30 = (-v25 rescue -__num(v25))
        v31 = (v29 ? v30 : v25)
        v32 = (v31 >= v18 rescue __js_op(:>=, v31, v18))
        if v32
            v35 = "#{v25} out of range for divisor #{v18}"
            v36 = StandardError.new(v35)
            raise(__thrown(v36))
        end
        (v21 = (v21 + 1 rescue __num(v21) + 1))
    end
end
v40 = [32, 64]
for v42 in __values(v40)
    v49 = [2, 3, 4, 5, 6, 8]
    for v51 in __values(v49)
        v52 = (v42 * v51 rescue __js_op(:*, v42, v51))
        v55 = __foreign_send(v52, "to_i")
        v56 = (1 << v55 rescue __js_op(:<<, 1, v55))
        v58 = (v56 - 159 rescue __js_op(:-, v56, 159))
        v60 = 0
        while (v60 <= v51 rescue __js_op(:<=, v60, v51))
            v65 = (v42 * v60 rescue __js_op(:*, v42, v60))
            v66 = __ushr(v52, v65)
            v68 = (v66 - 1 rescue __js_op(:-, v66, 1))
            v69 = __foreign_send(v68, "to_i")
            v70 = (1 << v69 rescue __js_op(:<<, 1, v69))
            v72 = (v70 | 11400714819323198485 rescue __js_op(:|, v70, 11400714819323198485))
            v73 = checkRepeated_3(v58, v72)
            v74 = (-v72 rescue -__num(v72))
            v75 = checkRepeated_3(v58, v74)
            (v60 = (v60 + 1 rescue __num(v60) + 1))
        end
    end
end
for v77 in __values(v40)
    v82 = [2, 3, 4, 6]
    for v84 in __values(v82)
        v87 = (v77 * v84 rescue __js_op(:*, v77, v84))
        v88 = __foreign_send(v87, "to_i")
        v89 = (1 << v88 rescue __js_op(:<<, 1, v88))
        v91 = (v89 - 189 rescue __js_op(:-, v89, 189))
        v93 = (v91 - 1 rescue __js_op(:-, v91, 1))
        v95 = (v91 + 1 rescue __js_op(:+, v91, 1))
        v97 = (v91 * 2 rescue __js_op(:*, v91, 2))
        v99 = (v97 - 1 rescue __js_op(:-, v97, 1))
        v100 = (v91 * v91 rescue __js_op(:*, v91, v91))
        v102 = (v100 - 1 rescue __js_op(:-, v100, 1))
        v103 = [v93, v91, v95, v99, v102]
        for v105 in __values(v103)
            v106 = checkRepeated_3(v91, v105)
            v107 = (-v105 rescue -__num(v105))
            v108 = checkRepeated_3(v91, v107)
        end
    end
end
for v110 in __values(v40)
    v113 = [2, 4]
    for v115 in __values(v113)
        v119 = (v115 - 1 rescue __js_op(:-, v115, 1))
        v120 = (v110 * v119 rescue __js_op(:*, v110, v119))
        v122 = (v120 + 1 rescue __js_op(:+, v120, 1))
        v123 = __foreign_send(v122, "to_i")
        v124 = (1 << v123 rescue __js_op(:<<, 1, v123))
        v126 = (v124 + 1 rescue __js_op(:+, v124, 1))
        v127 = (v126 * v126 rescue __js_op(:*, v126, v126))
        v129 = (v127 - 3 rescue __js_op(:-, v127, 3))
        v130 = checkRepeated_3(v126, v129)
        v132 = __foreign_send(v110, "to_i")
        v133 = (v126 << v132 rescue __js_op(:<<, v126, v132))
        v135 = (v133 + 7 rescue __js_op(:+, v133, 7))
        v136 = checkRepeated_3(v126, v135)
    end
end
for v138 in __values(v40)
    v141 = [2, 4]
    for v143 in __values(v141)
        v146 = (v138 * v143 rescue __js_op(:*, v138, v143))
        v147 = __foreign_send(v146, "to_i")
        v148 = (1 << v147 rescue __js_op(:<<, 1, v147))
        v150 = (v148 - 1 rescue __js_op(:-, v148, 1))
        v151 = (v150 * v150 rescue __js_op(:*, v150, v150))
        v153 = (v151 - 1 rescue __js_op(:-, v151, 1))
        v154 = checkRepeated_3(v150, v153)
        v156 = (v150 + 1 rescue __js_op(:+, v150, 1))
        v157 = checkRepeated_3(v150, v156)
    end
end
v160 = (2 ** 255)
v162 = (v160 - 19 rescue __js_op(:-, v160, 19))
v163 = 12345678901234567890123456789
v165 = 0
while (v165 < 200 rescue __js_op(:<, v165, 200))
    v169 = (v163 * v163 rescue __js_op(:*, v163, v163))
    v163 = (v169 % v162 rescue __js_op(:%, v169, v162))
    (v165 = (v165 + 1 rescue __num(v165) + 1))
end
v172 = shouldBe_1(v163, 36260996769751896565040950513605801167497797310772705034288993169759633740077)
v175 = (2 ** 256)
v178 = (2 ** 32)
v179 = (v175 - v178 rescue __js_op(:-, v175, v178))
v181 = (v179 - 977 rescue __js_op(:-, v179, 977))
v182 = 98765432109876543210987654321
v184 = 0
while (v184 < 200 rescue __js_op(:<, v184, 200))
    v188 = (v182 * v182 rescue __js_op(:*, v182, v182))
    v182 = (v188 % v181 rescue __js_op(:%, v188, v181))
    (v184 = (v184 + 1 rescue __num(v184) + 1))
end
v191 = shouldBe_1(v182, 48856533044910686660523345883058546538386844742543846581192521152919987323764)
v194 = (1 << 256)
v196 = (v194 - 189 rescue __js_op(:-, v194, 189))
v199 = (1 << 256)
v201 = (v199 - 357 rescue __js_op(:-, v199, 357))
v202 = []
v484 = 0
v204 = "0"
while (v204 < 16 rescue __js_op(:<, v204, 16))
    v484 = (v484 + 1 rescue __num(v484) + 1)
    v487 = (v484 > 1000 rescue __js_op(:>, v484, 1000))
    if v487
        break
    end
    v210 = (1 << 400)
    v212 = __foreign_send(v204, "to_i")
    v214 = (v212 * 11400714819323198485 rescue __js_op(:*, v212, 11400714819323198485))
    v215 = (v210 + v214 rescue __js_op(:+, v210, v214))
    v217 = (v215 + 12345 rescue __js_op(:+, v215, 12345))
    v218 = v202.push(v217)
    (v204 = (v204 + 1 rescue __num(v204) + 1))
end
v478 = 0
v220 = 0
while (v220 < 2147483648 rescue __js_op(:<, v220, 2147483648))
    v478 = (v478 + 1 rescue __num(v478) + 1)
    v481 = (v478 > 1000 rescue __js_op(:>, v478, 1000))
    if v481
        break
    end
    v225 = (v220 & 15 rescue __js_op(:&, v220, 15))
    v226 = (v202[v225] rescue __prop(v202, v225))
    v227 = (v226 % v196 rescue __js_op(:%, v226, v196))
    v228 = refMod_2(v226, v196)
    v229 = shouldBe_1(v227, v228)
    (v220 = (v220 + 1 rescue __num(v220) + 1))
end
v231 = 0
while (v231 < 150 rescue __js_op(:<, v231, 150))
    v236 = (v231 & 15 rescue __js_op(:&, v231, 15))
    v237 = (v202[v236] rescue __prop(v202, v236))
    v238 = (v237 % v196 rescue __js_op(:%, v237, v196))
    v239 = refMod_2(v237, v196)
    v240 = shouldBe_1(v238, v239)
    v241 = (v237 % v201 rescue __js_op(:%, v237, v201))
    v242 = refMod_2(v237, v201)
    v243 = shouldBe_1(v241, v242)
    (v231 = (v231 + 1 rescue __num(v231) + 1))
end
