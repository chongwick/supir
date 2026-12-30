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
def __copy(value)
    Array === value || Hash === value ? value.dup : value
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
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
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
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
v64 = "hello #{true} x#{3}"
v3 = { v64 => Float::EPSILON }
v4 = __copy(v3)
v7 = (((v4 ||= {})["k"] = 6) rescue __store(v4, "k", 6))
v9 = (v3["zz"] rescue __prop(v3, "zz"))
v10 = __copy(v9)
puts(v10)
v11 = nil
v13 = (v3["dyn"] rescue __prop(v3, "dyn"))
v14 = (v13 != nil)
puts(v14)
v69 = (v3 != nil)
v70 = (v4 != nil)
v71 = (v69 && v70)
v72 = (0 != nil)
v17 = (__php_true(v71) && v72)
puts(v17)
v19 = (!__php_true(v3))
puts(v19)
puts(Float::EPSILON)
v23 = {}
puts(v23)
v27 = nil
while true
    v56 = (v14 > 3 rescue __js_op(:>, v14, 3))
    if v56
        break
        v35 = 0
        while true
            v46 = Float::INFINITY
            v51 = (v46 == 2)
            if v51
                nxt_42 = true
                break
            end
            puts(nil)
            v30 = nil
            v37 = (v30 < v13 rescue __php_op(:<, v30, v13))
            break unless v37
            puts(v35)
            v41 = 0
            v60 = v41
            v41 = (v41 + 1 rescue __num(v41) + 1)
            v35 = (v60 + 2 rescue __php_op(:+, v60, 2))
        end
        if nxt_42
            nxt_42 = false
            next
        end
    end
    v31 = nil
    v44 = (v31 < 6 rescue __js_op(:<, v31, 6))
    break unless v44
    v38 = 2
    v38 = (v38 + 1 rescue __num(v38) + 1)
    while (v11 < 4 rescue __js_op(:<, v11, 4))
        v12 = "k"
        v12 = (v12 + 1 rescue __num(v12) + 1)
    end
    next
    v46 = Float::INFINITY
    v41 = 0
    v60 = v41
    v41 = (v41 + 1 rescue __num(v41) + 1)
end
puts(nil)
v30 = nil
v31 = nil
puts(nil)
