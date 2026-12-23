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
def __clone(value)
    value.dup
rescue StandardError
    value
end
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
def __to_f(value)
    case value
    when true then 1.0
    else value.respond_to?(:to_f) ? value.to_f : 0.0
    end
end
def __to_object(value)
    case value
    when nil then {}
    when Hash then value
    when Array then value.each_with_index.to_h { |item, index| [index, item] }
    when Integer, Float, String, true, false then { "scalar" => value }
    else value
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
def __at(object, key)
    object[key]
rescue StandardError
    __prop(object, key)
end
def __unset(object, keys, name = nil)
    last = name.nil? ? keys.pop : nil
    keys.each { |key| object = __at(object, key) }
    if Hash === object
        object.delete(name.nil? ? last : name)
    elsif object.frozen?
        nil
    elsif !name.nil?
        ivar = :"@#{__clean(name)}"
        object.remove_instance_variable(ivar) if object.instance_variable_defined?(ivar)
    elsif Array === object && Integer === last && last.abs < object.size
        object[last] = nil
    end
    nil
end
v1 = 12
v2 = 5
v3 = (v1 + v2 rescue __php_op(:+, v1, v2))
puts(v3)
v5 = (v1 ^ v2 rescue __php_op(:^, v1, v2))
puts(v5)
v9 = (v1 / v2 rescue __php_op(:/, v1, v2))
puts(v9)
puts(v9)
v11 = (v1 << v2 rescue __php_op(:<<, v1, v2))
puts(v11)
v13 = (v1 ** v2 rescue __php_op(:**, v1, v2))
puts(v13)
v15 = (v1.to_s + v2.to_s)
puts(v15)
v17 = (v1 == v2)
puts(v17)
v18 = nil
v19 = (v1 != v2)
puts(v19)
puts(v18)
class Point
end
v98 = __copy(Point)
v99 = v98.new()
v100 = __clone(v99)
v101 = __unset(v100, [], "x")
v23 = (!v101.eql?(v2))
puts(v23)
v25 = (v1 < v2 rescue __php_op(:<, v1, v2))
puts(v25)
v27 = (v1 == v2)
puts(v27)
v29 = (v1 > v2 rescue __php_op(:>, v1, v2))
puts(v29)
v31 = (v1 != v2)
puts(v31)
v32 = nil
v33 = (v1 <=> v2)
puts(v33)
v35 = (__php_true(v1) && __php_true(v2))
puts(v35)
v43 = (v1 | v2 rescue __php_op(:|, v1, v2))
puts(v43)
v44 = nil
v37 = (__php_true(v1) || __php_true(v44))
puts(v37)
v39 = (!!__php_true(v1) ^ !!__php_true(v1))
puts(v39)
v41 = (v1 & v2 rescue __php_op(:&, v1, v2))
puts(v41)
def area(w:, h: 2)
    v88 = w
    v90 = h
    v91 = (v88 >> v90)
    return v91
end
v45 = (v1 ^ v2 rescue __php_op(:^, v1, v2))
puts(v45)
puts(v98)
v49 = (!!__php_true(v1) ^ !!__php_true(v2))
puts(v49)
v51 = __ushr(v1, v45)
puts(v51)
v53 = (v1.nil? ? v2 : v1)
puts(v53)
v55 = (!__php_true(v1))
puts(v55)
v57 = (~v1 rescue ~__to_i(v1))
puts(v57)
v59 = (~v1)
puts(v59)
v61 = (+v1 rescue __num(v1))
puts(v61)
v1 = (v1 + 1 rescue __num(v1) + 1)
v63 = v1
puts(v63)
v1 = (v1 - 1 rescue __num(v1) - 1)
v65 = v1
puts(v65)
v67 = v1
v1 = (v1 + 1 rescue __num(v1) + 1)
puts(v67)
puts(v32)
v73 = (__php_true(v1) ? "yes" : "no")
puts(v73)
v75 = __to_i(v1)
puts(v75)
v77 = __to_f(v1)
puts(v77)
v79 = v1.to_s
puts(v79)
v81 = (!!__php_true(v1))
puts(v81)
v83 = Array(v1)
puts(v83)
v85 = __to_object(v1)
puts(v85)
