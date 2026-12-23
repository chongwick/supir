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
def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __js_and(left, right)
    __js_true(left) ? right : left
end
def __js_or(left, right)
    __js_true(left) ? left : right
end
def __coalesce(left, right)
    left.nil? ? right : left
end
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
def __store(object, key, value)
    case object
    when nil, true, false, Numeric, Symbol, String then value
    when Array then Integer === key ? value : __prop_set(object, key, value)
    else __prop_set(object, key, value)
    end
rescue *SEQ_TOLERATED
    value
end
def __at(object, key)
    object[key]
rescue StandardError
    __prop(object, key)
end
def __put(object, key, value)
    object[key] = value
rescue StandardError
    __store(object, key, value)
end
def __prop_update(object, name)
    __prop_set(object, name, yield(__prop(object, name)))
end
def __update(object, key)
    __put(object, key, yield(__at(object, key)))
end
v1 = 12
v2 = (!__js_true(v1))
puts(v2)
v4 = (~v1 rescue ~__to_i(v1))
puts(v4)
v6 = (-v1 rescue -__num(v1))
puts(v6)
v8 = (+v1 rescue __num(v1))
puts(v8)
v1 = (v1 + 1 rescue __num(v1) + 1)
v10 = v1
puts(v10)
v1 = (v1 - 1 rescue __num(v1) - 1)
v12 = v1
puts(v12)
v14 = v1
v1 = (v1 + 1 rescue __num(v1) + 1)
puts(v14)
v16 = v1
v1 = (v1 - 1 rescue __num(v1) - 1)
puts(v16)
v18 = 12
v18 = (v18 + 5 rescue __js_op(:+, v18, 5))
v22 = [12]
v25 = __update(v22, 0) { |old| (old + 5 rescue __js_op(:+, old, 5)) }
v28 = { "k" => 12 }
v30 = __prop_update(v28, "k") { |old| (old + 5 rescue __js_op(:+, old, 5)) }
v32 = v22[0]
v33 = __prop(v28, "k")
puts(v18, v32, v33)
v18 = 12
v18 = (v18 - 5 rescue __js_op(:-, v18, 5))
v22 = [12]
v42 = __update(v22, 0) { |old| (old - 5 rescue __js_op(:-, old, 5)) }
v28 = { "k" => 12 }
v47 = __prop_update(v28, "k") { |old| (old - 5 rescue __js_op(:-, old, 5)) }
v49 = v22[0]
v50 = __prop(v28, "k")
puts(v18, v49, v50)
v18 = 12
v18 = (v18 * 5 rescue __js_op(:*, v18, 5))
v22 = [12]
v59 = __update(v22, 0) { |old| (old * 5 rescue __js_op(:*, old, 5)) }
v28 = { "k" => 12 }
v64 = __prop_update(v28, "k") { |old| (old * 5 rescue __js_op(:*, old, 5)) }
v66 = v22[0]
v67 = __prop(v28, "k")
puts(v18, v66, v67)
v18 = 12
v18 = (v18 / 5 rescue __js_op(:/, v18, 5))
v22 = [12]
v76 = __update(v22, 0) { |old| (old / 5 rescue __js_op(:/, old, 5)) }
v28 = { "k" => 12 }
v81 = __prop_update(v28, "k") { |old| (old / 5 rescue __js_op(:/, old, 5)) }
v83 = v22[0]
v84 = __prop(v28, "k")
puts(v18, v83, v84)
v18 = 12
v18 = (v18 % 5 rescue __js_op(:%, v18, 5))
v22 = [12]
v93 = __update(v22, 0) { |old| (old % 5 rescue __js_op(:%, old, 5)) }
v28 = { "k" => 12 }
v98 = __prop_update(v28, "k") { |old| (old % 5 rescue __js_op(:%, old, 5)) }
v100 = v22[0]
v101 = __prop(v28, "k")
puts(v18, v100, v101)
v18 = 12
v18 = (v18 ** 5 rescue __js_op(:**, v18, 5))
v22 = [12]
v110 = __update(v22, 0) { |old| (old ** 5 rescue __js_op(:**, old, 5)) }
v28 = { "k" => 12 }
v115 = __prop_update(v28, "k") { |old| (old ** 5 rescue __js_op(:**, old, 5)) }
v117 = v22[0]
v118 = __prop(v28, "k")
puts(v18, v117, v118)
v18 = 12
v18 = (v18.to_s + 5.to_s)
v22 = [12]
v127 = __update(v22, 0) { |old| (old.to_s + 5.to_s) }
v28 = { "k" => 12 }
v132 = __prop_update(v28, "k") { |old| (old.to_s + 5.to_s) }
v134 = v22[0]
v135 = __prop(v28, "k")
puts(v18, v134, v135)
v18 = 12
v18 = (v18 & 5 rescue __js_op(:&, v18, 5))
v22 = [12]
v144 = __update(v22, 0) { |old| (old & 5 rescue __js_op(:&, old, 5)) }
v28 = { "k" => 12 }
v149 = __prop_update(v28, "k") { |old| (old & 5 rescue __js_op(:&, old, 5)) }
v151 = v22[0]
v152 = __prop(v28, "k")
puts(v18, v151, v152)
v18 = 12
v18 = (v18 | 5 rescue __js_op(:|, v18, 5))
v22 = [12]
v161 = __update(v22, 0) { |old| (old | 5 rescue __js_op(:|, old, 5)) }
v28 = { "k" => 12 }
v166 = __prop_update(v28, "k") { |old| (old | 5 rescue __js_op(:|, old, 5)) }
v168 = v22[0]
v169 = __prop(v28, "k")
puts(v18, v168, v169)
v18 = 12
v18 = (v18 ^ 5 rescue __js_op(:^, v18, 5))
v22 = [12]
v178 = __update(v22, 0) { |old| (old ^ 5 rescue __js_op(:^, old, 5)) }
v28 = { "k" => 12 }
v183 = __prop_update(v28, "k") { |old| (old ^ 5 rescue __js_op(:^, old, 5)) }
v185 = v22[0]
v186 = __prop(v28, "k")
puts(v18, v185, v186)
v18 = 12
v18 = (v18 << 5 rescue __js_op(:<<, v18, 5))
v22 = [12]
v195 = __update(v22, 0) { |old| (old << 5 rescue __js_op(:<<, old, 5)) }
v28 = { "k" => 12 }
v200 = __prop_update(v28, "k") { |old| (old << 5 rescue __js_op(:<<, old, 5)) }
v202 = v22[0]
v203 = __prop(v28, "k")
puts(v18, v202, v203)
v18 = 12
v18 = (v18 >> 5 rescue __js_op(:>>, v18, 5))
v22 = [12]
v212 = __update(v22, 0) { |old| (old >> 5 rescue __js_op(:>>, old, 5)) }
v28 = { "k" => 12 }
v217 = __prop_update(v28, "k") { |old| (old >> 5 rescue __js_op(:>>, old, 5)) }
v219 = v22[0]
v220 = __prop(v28, "k")
puts(v18, v219, v220)
v18 = 12
v18 = __ushr(v18, 5)
v22 = [12]
v229 = __update(v22, 0) { |old| __ushr(old, 5) }
v28 = { "k" => 12 }
v234 = __prop_update(v28, "k") { |old| __ushr(old, 5) }
v236 = v22[0]
v237 = __prop(v28, "k")
puts(v18, v236, v237)
v18 = 12
v18 = __js_and(v18, 5)
v22 = [12]
v246 = __update(v22, 0) { |old| __js_and(old, 5) }
v28 = { "k" => 12 }
v251 = __prop_update(v28, "k") { |old| __js_and(old, 5) }
v253 = v22[0]
v254 = __prop(v28, "k")
puts(v18, v253, v254)
v18 = 12
v18 = __js_or(v18, 5)
v22 = [12]
v263 = __update(v22, 0) { |old| __js_or(old, 5) }
v28 = { "k" => 12 }
v268 = __prop_update(v28, "k") { |old| __js_or(old, 5) }
v270 = v22[0]
v271 = __prop(v28, "k")
puts(v18, v270, v271)
v18 = 12
v18 = (v18.nil? ? 5 : v18)
v22 = [12]
v280 = __update(v22, 0) { |old| __coalesce(old, 5) }
v28 = { "k" => 12 }
v285 = __prop_update(v28, "k") { |old| __coalesce(old, 5) }
v287 = v22[0]
v288 = __prop(v28, "k")
puts(v18, v287, v288)
